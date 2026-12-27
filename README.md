# This is the sigmaSchool mission 5 project hello hello

## API Features

### Recipes
- **GET `/db-check`** – Check database connection and current server time.
- **GET `/recipes`** – Retrieve a list of all recipes.
- **GET `/recipe/:id`** – Retrieve a single recipe by its ID.
- **POST `/recipes/add_new`** – Add a new recipe.  
  Required JSON body: `name`, `ingredients`, `author_id`, `category_id`, `instructions`.

### Users
- **GET `/users`** – Retrieve a list of all users.
- **POST `/users/add_new`** – Add a new user.  
  Required JSON body: `username`, `email`, `password`.

### Categories
- **GET `/categories`** – Retrieve a list of all recipe categories.

### Error Handling
- Returns `404` JSON `{ "error": "Route not found" }` for any undefined route.
- Returns `500` JSON `{ "error": "Something went wrong" }` if a database query fails.
![alt text]({C1D4975C-8FFA-4A47-85F3-1AF9508FEBC5}.png)