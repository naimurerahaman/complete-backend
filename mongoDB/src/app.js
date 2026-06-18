const express = require("express");
const noteModel = require("./models/note.model");
const app = express();
app.use(express.json());

// create note
app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });
  res.status(201).json({
    message: "Note created successfully",
  });
});

// find all notes --  [{}, {}] or  []
app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "notes fetched successfully",
    notes: notes,
  });
});

//fineOne -- find by title -- {} or null
app.get("/notes/:title", async (req, res) => {
  const title = req.params.title;
  const note = await noteModel.findOne({
    title: title,
  });
  res.status(200).json({
    message: "notes fetched successfully",
    note: note,
  });
});

// delete note
app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "Note deleted successfully",
  });
});

// update note
app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description;
  await noteModel.findOneAndUpdate({ _id: id }, { description: description });
  res.status(200).json({
    message: "Note updated successfully",
  });
});

module.exports = app;
