// each recipe has three properties:

// name
// cookingMethod
// ingredients

// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------
import express from "express";
import fs from "fs/promises";

const app = express();

const port = 3000;

app.listen(port, () => {
  console.log(`it's going on port: ${port}`);
});
// ---------------------------------
// Helper Functions
// ---------------------------------

// 1. getAllRecipes()
async function getAllRecipes() {
  const data = await fs.readFile("recipes-data.json", "utf8");
  const parsedData = JSON.parse(data);
  return parsedData;
}

// 2. getOneRecipe(index)
async function getOneRecipe(index) {
  const data = await fs.readFile("recipes-data.json", "utf8");
  const parsedData = JSON.parse(data);
  const recipe = parsedData[index];
  return recipe;
}
// 3. getAllRecipeNames()

async function getAllRecipeNames() {
  const data = await fs.readFile("recipes-data.json", "utf8");
  const parsedData = JSON.parse(data);

  const names = [];
//This loop goes through the entire parsedData array one item at a time, and for each recipe it extracts the name and adds it to the names array.
  for (let i = 0; i < parsedData.length; i++) {
    names.push(parsedData[i].name);
  }

  return names;
}

// 4. getRecipesCount()


async function getRecipesCount() {
  const data = await fs.readFile("recipes-data.json", "utf8");
  const parsedData = JSON.parse(data);

  return parsedData.length;
}

// mental model: 
// parsedData → whole menu (array)
// parsedData.length → how many dishes exist
// parsedData[index] → one dish
// parsedData[index].ingredients → ingredients list

// ---------------------------------
// API Endpoints
// ---------------------------------

// 1. GET /get-all-recipes
app.get("/get-all-recipes", async (req, res) => {
  // call the helper function, store in variable
    const recipes = await getAllRecipes();
    // send json data back to the browser as a response
    res.json(recipes)
});

// 2. GET /get-one-recipe/:index

app.get("/get-one-recipe/:index", async (req, res) => {
    //store the index into a variable
    const recipeIndex = Number(req.params.index);
  // call the helper function, store in variable, The helper function returns exactly one book.
    const recipe = await getOneRecipe(recipeIndex);
    // send json data back as a response
    res.json(recipe);
});

// 3. GET /get-all-recipe-names

app.get("/get-all-recipe-names", async (req, res) => {
  const names = await getAllRecipeNames();
  res.json(names);
});

// 4. GET /get-recipes-count

app.get("/get-recipes-count", async (req, res) => {
  const count = await getRecipesCount();
  res.json(count);
});