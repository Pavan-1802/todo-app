const express = require("express");
const router = express.Router();
const {createTask, getTasks, updateTask, deleteTask, changeTaskStatus} = require("../controllers/taskController")

router.post("/tasks", createTask);
router.get("/tasks", getTasks);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);
router.patch("/tasks/:id", changeTaskStatus);

module.exports = router;