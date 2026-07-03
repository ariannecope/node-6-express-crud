// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------

// import node modules
//Express is what lets us build a web server. It's a toolkit for building APIs
import express from "express";

//fs stands for File System.
//It lets JavaScript interact with files on your computer.
//In this assignment we're using it to read: books-data.json
//promises means we can use await
import fs from "fs/promises";

// app instance of express
//This creates your Express application.
//You can think of it like:
//"I'm making a new server."
//Everything later starts with
//app
//because you're telling your server what to do.
//For example:
//app.get(...) means "Server, when someone visits this URL..."
const app = express();

// port
// Every server needs a port.
// Think of it as a numbered door.
// Your computer has one IP address.
// Different programs answer different doors.
const port = 3000;

// middleware for using JSON
//Middleware is code that runs before your endpoints.
//This one says: "If someone sends JSON, automatically turn it into a JavaScript object."
app.use(express.json());

// start server!
app.listen(port, () => {
  console.log(`it's going on port: ${port}`);
});

// ---------------------------------
// Helper Functions
// ---------------------------------

// 1. getAllBooks()
async function getAllBooks() {
  const data = await fs.readFile("books-data.json", "utf8");
  const parsedData = JSON.parse(data);
  //The helper function hands the array back.
  return parsedData;
}

// 2. getOneBook(index)

async function getOneBook(index) {
  const data = await fs.readFile("books-data.json", "utf8");
  const parsedData = JSON.parse(data);
  const book = parsedData[index];
  return book;
}

// 3. getOneBookTitle(index)

async function getOneBookTitle(index) {
  const data = await fs.readFile("books-data.json", "utf8");
  const parsedData = JSON.parse(data);
  const bookTitle = parsedData[index].title;
  return bookTitle;
}

// ---------------------------------
// API Endpoints
//the part clients actually interact with.

// Browser

// ↓

// GET /get-one-book/3

// ↓

// Express endpoint

// ↓

// Helper function

// ↓

// JSON response
// ---------------------------------

// 1. GET /get-all-books
app.get("/get-all-books", async (req, res) => {
  // call the helper function, store in variable
    const books = await getAllBooks();
    // send json data back to the browser as a response
    res.json(books)
});

// 2. GET /get-one-book/:index

// The colon is important.
// It means: "This part changes."
// So all of these work:
// /get-one-book/0
// /get-one-book/1
// /get-one-book/2

// Express stores that value here: req.params.index

// If the URL is: /get-one-book/5

// then req.params.index

// equals "5"

// Notice that's a string, not a number. That's why we convert it: Number(req.params.index)

app.get("/get-one-book/:index", async (req, res) => {
    //store the index into a variable
    const bookIndex = Number(req.params.index);
  // call the helper function, store in variable, The helper function returns exactly one book.
    const book = await getOneBook(bookIndex);
    // send json data back as a response
    res.json(book)
});

// 3. GET /get-one-book-title/:index — try writing this one yourself!

app.get("/get-one-book-title/:index", async (req, res) => {
    //store the index into a variable
    const bookIndex = Number(req.params.index);
  // call the helper function, store in variable
    const bookTitle = await getOneBookTitle(bookIndex);
    // send json data back as a response
    res.json(bookTitle)
});