# Express Notes

1. Dynamic Routing

    ```bash
    app.get('/xyz/:id', (req, res) => {
        const dynamicId = req.params.id;
        res.send(`The ID is: ${dynamicId}`);
    });

    # if many
    // Visiting /users/10/books/99
    app.get('/users/:userId/books/:bookId', (req, res) => {
        const { userId, bookId } = req.params;
        res.send(`User: ${userId}, Book: ${bookId}`);
    });
    ```

2. Reading Query Parameters in Express

    ```bash
    # Matches /search?term=shoes&color=red
    app.get('/search', (req, res) => {
        const { term, color } = req.query;
        res.send(`Searching for ${color} ${term}`);
    });

    # <!-- Submitting this navigates to: /search?term=shoes&color=red -->
    <form action="/search" method="GET">
        <input type="text" name="term" placeholder="Search item..." />
        <input type="text" name="color" placeholder="Color..." />
        <button type="submit">Search</button>
    </form>
    ```