const express = require("express");
const router = express.Router();
const taskController = require("../controllers/task.controller.js");

router.post("/create-task", taskController.createTask);
router.get("/all-tasks", taskController.getTasks);
router.get("/task/:id", taskController.getTaskById);
router.put("/update-task/:id", taskController.updateTask);
router.delete("/delete-task/:id", taskController.deleteTask);

module.exports = router;