const taskModel = require("../models/task.model.js");
const jwt = require("jsonwebtoken");

async function createTask(req, res) {
    const {title, description, status} = req.body;
    const task = new taskModel({
        title,
        description,
        status: status || "pending",
    })
    await task.save();
    res.status(201).json({
        message: "task created successfully",
        task: {
            id: task._id,
            title: task.title,
            description: task.description,
            status: task.status,
            createdAt: task.createdAt,
        }
    })

}

async function getTasks(req,res) {
    const tasks = await taskModel.find();
    res.status(200).json({
        tasks: tasks,
    })

}

async function getTaskById(req,res) {
    const task = await taskModel.findById(req.params.id);
    if(!task){
        return res.status(404).json({
            message: "task not found",
        })
    }
    res.status(200).json({
        task: task,
    })
}

async function updateTask(req, res) {
    const task = await taskModel.findById(req.params.id);
    if(!task){
        return res.status(404).json({
            message: "task not found",
        })
    }
    const {title, description, status} = req.body;
    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    await task.save();
    res.status(200).json({
        message: "task updated successfully",
        task: task,
})
}

async function deleteTask(req,res) {
    const task = await taskModel.findById(req.params.id);
    if(!task){
        return res.status(404).json({
            message: "task not found",
        })
    }
    await task.deleteOne();
    res.status(200).json({
        message: "task deleted successfully",
    })
}

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
}