import { useEffect, useState } from "react";
import "./App.css";

const API = {
  recipes: "https://sigmaschoolmission5-production.up.railway.app/recipes",
  createRecipe: "https://sigmaschoolmission5-production.up.railway.app/recipes/add_new",

  users: "https://sigmaschoolmission5-production.up.railway.app/users",
  createUser: "https://sigmaschoolmission5-production.up.railway.app/users/add_new",

  categories: "https://sigmaschoolmission5-production.up.railway.app/categories",
};

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch(API.recipes).then((res) => res.json()),
      fetch(API.users).then((res) => res.json()),
      fetch(API.categories).then((res) => res.json()),
    ]).then(([recipesData, usersData, categoriesData]) => {
      setRecipes(recipesData);
      setUsers(usersData);
      setCategories(categoriesData);
    });
  }, []);

  function getAuthorName(id) {
    const user = users.find((u) => u.id === id);
    return user ? user.username : "Unknown";
  }

  function getCategoryName(id) {
    const category = categories.find((c) => c.id === id);
    return category ? category.categorie : "Unknown";
  }

  return (
    <section>
      <h2>Recipes</h2>

      {recipes.map((recipe) => (
        <article key={recipe.id}>
          <h3>
            #{recipe.id} — {recipe.name}
          </h3>
          <p>{recipe.ingredients}</p>
          <p>{recipe.instructions}</p>
          <small>
            Author: {getAuthorName(recipe.author_id)} | Category:{" "}
            {getCategoryName(recipe.category_id)}
          </small>
        </article>
      ))}
    </section>
  );
}

function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API.users)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        if (data.length > 0) setAuthorId(String(data[0].id));
      });

    fetch(API.categories)
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        if (data.length > 0) setCategoryId(String(data[0].id));
      });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    await fetch(API.createRecipe, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        ingredients,
        instructions,
        author_id: Number(authorId),
        category_id: Number(categoryId),
      }),
    });

    setName("");
    setIngredients("");
    setInstructions("");
    if (users.length > 0) setAuthorId(String(users[0].id));
    if (categories.length > 0) setCategoryId(String(categories[0].id));

    alert("Recipe added!");
  }

  return (
    <section>
      <h2>Add Recipe</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Recipe name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
        />

        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
        />

        <select
          value={authorId}
          onChange={(event) => setAuthorId(event.target.value)}
        >
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.username}
            </option>
          ))}
        </select>

        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.categorie}
            </option>
          ))}
        </select>

        <button type="submit">Add Recipe</button>
      </form>
    </section>
  );
}

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <section>
      <h2>Users</h2>

      {users.map((user) => (
        <p key={user.id}>
          {user.username} - {user.email}
        </p>
      ))}
    </section>
  );
}

function AddUser() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    await fetch(API.createUser, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    });

    setUsername("");
    setEmail("");
    setPassword("");

    alert("User added!");
  }

  return (
    <section>
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit">Add User</button>
      </form>
    </section>
  );
}

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <section>
      <h2>Categories</h2>

      {categories.map((category) => (
        <p key={category.id}>{category.categorie}</p>
      ))}
    </section>
  );
}

function App() {
  return (
    <main>
      <header className="hero">
        
        <h1>
          Kitchen<span>Base</span>
        </h1>
        <p>A simple, modern recipe collection</p>
      </header>

      <Recipes />
      <AddRecipe />

      <Users />
      <AddUser />

      <Categories />
    </main>
  );
}

export default App;