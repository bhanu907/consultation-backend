const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// POST
router.post("/", async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

// DELETE ✅
router.delete("/:id", async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Project deleted" });
});

module.exports = router;
