const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");

router.post("/create", projectController.createProject);
router.get("/", projectController.getAllProjects);
router.get("/:id", projectController.getProjectById);
router.put("/update/:id", projectController.updateProject);
router.delete("/delete/:id", projectController.deleteProject);
router.patch("/:id/status", projectController.changeProjectStatus);
router.patch("/:id/workflow-status", projectController.changeWorkflowStatus);

module.exports = router;
