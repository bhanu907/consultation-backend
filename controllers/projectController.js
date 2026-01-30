const Project = require("../models/Project");

// GET all projects
exports.getProjects = async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
};

// CREATE project
exports.createProject = async (req, res) => {
  const { name, description, image } = req.body;

  const project = new Project({
    name,
    description,
    image,
  });

  const createdProject = await project.save();
  res.status(201).json(createdProject);
};

// DELETE project ✅
exports.deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  await project.deleteOne();
  res.json({ message: "Project removed" });
};
