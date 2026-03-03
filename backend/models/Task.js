const mongoose = require("mongoose");
const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default:""
    },
    status: {
        type: String,
        required: true,
        default: "pending"
    },
    dueDate: {
        type: Date,
        default: new Date().toISOString().split("T")[0]
    }
}, {
    timestamps: true
});

const Task = mongoose.model("Task", TaskSchema);

module.exports = Task;
