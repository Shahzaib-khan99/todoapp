# Getting Started with EJS

1. Install ejs package

    ```bash
    npm i ejs
    ```

2. Config ejs

    ```bash
    app.set('view engine', 'ejs');
    ```

3. Add stylesheets (CSS)

    ```bash
    # Serve static files from the "public" directory
    app.use(express.static("public"));

    # link stylesheet using direct relative path
    <link rel="stylesheet" href="/styles.css">
    ```