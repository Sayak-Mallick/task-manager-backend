const Task = require('../models/task.model');

class TaskService {
    find = async () => {
        const tasks = await Task.find({});
        return tasks;
    };

    create = async (data) => {
        const task = new Task(data);
        const savedTask = await task.save();
        return savedTask;
    };

    update = async (id, data) => {
        const updatedTask = await Task.findByIdAndUpdate(id, data, {
            new: true,
        });
        return updatedTask;
    };

    delete = async (id) => {
        const deletedTask = await Task.findByIdAndDelete(id);
        return deletedTask;
    };
}

module.exports = TaskService;
