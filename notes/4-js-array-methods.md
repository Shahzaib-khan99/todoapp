# JS array methods

1. findIndex: to find the index of element for array of objects

    ```js
    const items = [{ id: 1 }, { id: 2 }, { id: 3 }];

    const targetId = 2;

    const index = items.findIndex((item) => item.id === targetId);

    if (index !== -1) {
        items.splice(index, 1);
    }
    ```