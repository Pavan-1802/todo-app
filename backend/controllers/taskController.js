const Task = require("../models/Task");

const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;
        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }
        const task = await Task.create({ title, description, dueDate });
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getTasks = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const [tasks, totalTasks] = await Promise.all([
            Task.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
            Task.countDocuments(),
        ]);

        const totalPages = Math.ceil(totalTasks / limit);

        res.status(200).json({
            tasks,
            pagination: {
                totalTasks,
                totalPages,
                currentPage: page,
                limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
            },
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateTask = async (req, res) => {
    try {
        const { title, description, status, dueDate } = req.body;
        if (!title || !description || !status || !dueDate) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const task = await Task.findByIdAndUpdate(req.params.id, { title, description, status, dueDate }, { new: true });
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const changeTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ error: "Status is required" });
        }
        const task = await Task.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    changeTaskStatus
};
