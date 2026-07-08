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
// This is an asynchronous helper function.
// It accepts one parameter, "index", which tells us which recipe we want.
async function getOneRecipe(index) {

  // Read the contents of the recipes-data.json file.
  // "await" pauses the function until the file has been read.
  // "utf8" tells Node to return the file as readable text instead of raw binary data.
  const data = await fs.readFile("recipes-data.json", "utf8");

  // Convert the JSON text into a JavaScript array/object
  // so we can work with it in our code.
  const parsedData = JSON.parse(data);

  // Grab one recipe from the array using the index that was passed into the function.
  // For example:
  // index = 0 → first recipe
  // index = 1 → second recipe
  const recipe = parsedData[index];

  // Send that single recipe back to whatever called this function.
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

// Create a GET endpoint.
// The ":index" is a dynamic route parameter (a placeholder) that can be any number.
// Example requests:
// /get-one-recipe/0
// /get-one-recipe/2
app.get("/get-one-recipe/:index", async (req, res) => {

    // Get the index from the URL.
    // req.params.index is a string, so convert it to a number.
    const recipeIndex = Number(req.params.index);

    // Call the helper function and wait for it to finish.
    // Pass in the recipe index we got from the URL.
    // The helper function returns one recipe.
    const recipe = await getOneRecipe(recipeIndex);

    // Send the recipe back to the client as JSON.
    // Express automatically converts the JavaScript object into JSON.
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