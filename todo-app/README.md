# Todo App — WAD Task 3

This project uses Node.js, Express, EJS, MongoDB Atlas, and Mongoose.

## Task 3 features

- **Insert Todo:** The form in `views/home.ejs` sends a `POST` request to `/todo` with `title` and `description` fields. The backend validates the input and saves the todo in MongoDB.
- **Search Todos:** The search field filters the displayed todos as the user types. It checks both the todo title and description.

The app also keeps the existing edit and delete functionality.

## Run locally

1. Install Node.js 20.19 or newer.
2. Open a terminal in the `todo-app` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in this folder. Copy the format from `.env.example` and replace the placeholders with your MongoDB Atlas connection details. Use the `todo_app` database name in the URI.
5. Start the app:

   ```bash
   npm run dev
   ```

6. Open <http://localhost:4000>.

MongoDB Mongoose will create the `todos` collection automatically when the first todo is saved.

## Deploy to Vercel

1. Push this project to a new GitHub repository. The `.gitignore` excludes `.env` and `node_modules`; do not commit your real database credentials.
2. Import the repository into Vercel.
3. In the Vercel project settings, add an environment variable named `MONGO_URI` and set its value to the same MongoDB Atlas connection string used locally.
4. Make sure the MongoDB Atlas network access rules allow the deployed application to reach the cluster.
5. Deploy or redeploy the project.

The included `vercel.json` routes requests to the Express app. The app exports the Express application for Vercel and starts a local server when run with Node.js.

## MongoDB details

- Database: `todo_app`
- Collection: `todos` (created automatically by Mongoose)
- Environment variable: `MONGO_URI`
