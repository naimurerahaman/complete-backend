const express = require("express");
const app = express();
app.listen(3000, () => {
  console.log("Server is running on 3000");
});

app.get("/", (req, res) => {
  //to access any data that comes from Fronted, we use req
  res.send("Hello World"); //to send any data fron backend to frontend, we use res
});

app.get("/about", (req, res) => {
  res.send("This is about page");
});

//API is use to communicate between two applications(like frontend & backend)

// GET - if we want to fetch data from the server we use GET
// POST - if we want to send data to server we use POST
// PATCH - When data is already present in serverand we want to update the data then we use PATCH
// DELETE - When data is already present in server and we want to delete the data then we use DELETE
