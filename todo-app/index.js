
import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

// Application configuration
app.set("view engine", "ejs");
app.set("views", path.join(currentDirectory, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(currentDirectory, "public")));

// Todo schema
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
  },
  description: {
    type: String,
    default: "",
    trim: true,
    maxlength: 1000,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Todo =
  mongoose.models.Todo || mongoose.model("Todo", todoSchema);

// MongoDB connection
let databaseConnectionPromise;

async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error(
      "MONGO_URI is missing. Add it to your .env file or Vercel environment variables."
    );
  }

  if (!databaseConnectionPromise) {
    databaseConnectionPromise = mongoose
      .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 10000,
      })
      .catch((error) => {
        databaseConnectionPromise = undefined;
        throw error;
      });
  }

  await databaseConnectionPromise;
}

mongoose.connection.on("disconnected", () => {
  databaseConnectionPromise = undefined;
});

// Connect to MongoDB before handling application routes
app.use(async (req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (error) {
    next(error);
  }
});

// Display all todos
app.get("/", async (req, res, next) => {
  console.log("Homepage request received");

  try {
    const todos = await Todo.find().sort({ date: -1 });

    console.log("Todos fetched:", todos.length);

    res.render("home", { todos }, (error, html) => {
      if (error) {
        console.error("EJS RENDER ERROR:", error.stack);

        return res.status(500).send(
          "EJS Error: " + error.message
        );
      }

      res.send(html);
    });
  } catch (error) {
    console.error("HOMEPAGE DATABASE ERROR:", error.stack);
    next(error);
  }
});

// Insert a new todo
app.post("/todo", async (req, res, next) => {
  try {
    const title =
      typeof req.body.title === "string"
        ? req.body.title.trim()
        : "";

    const description =
      typeof req.body.description === "string"
        ? req.body.description.trim()
        : "";

    if (!title) {
      return res.status(400).send(
        "Todo title is required. Go back and enter a title."
      );
    }

    if (title.length > 120 || description.length > 1000) {
      return res.status(400).send(
        "Title must be 120 characters or less and description 1000 characters or less."
      );
    }

    await Todo.create({
      title,
      description,
    });

    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

// Update an existing todo
app.post("/todo/:id", async (req, res, next) => {
  try {
    const title =
      typeof req.body.title === "string"
        ? req.body.title.trim()
        : "";

    const description =
      typeof req.body.description === "string"
        ? req.body.description.trim()
        : "";

    if (!title) {
      return res.status(400).send(
        "Todo title is required."
      );
    }

    await Todo.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
      },
      {
        runValidators: true,
      }
    );

    res.redirect("/");
  } catch (error) {
    next(error);
  }
});

// Delete a todo
app.delete("/todo/:id", async (req, res, next) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(
      req.params.id
    );

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found.",
      });
    }

    res.status(200).json({
      success: true,
    });
  } catch (error) {
    next(error);
  }
});

// Handle invalid routes
app.use((req, res) => {
  res.status(404).send("Page not found.");
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("========== TODO APP ERROR ==========");
  console.error("URL:", req.method, req.originalUrl);
  console.error(error.stack || error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).send(
    "Something went wrong. Check the server terminal."
  );
});

// Start local server
if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 4000;

  app.listen(port, () => {
    console.log(
      `Server is running at http://localhost:${port}`
    );
  });

  connectToDatabase()
    .then(() => {
      console.log("Connected to MongoDB successfully.");
    })
    .catch((error) => {
      console.error(
        "MongoDB connection failed:",
        error.message
      );
    });
}

// Export Express application for Vercel
export default app;
