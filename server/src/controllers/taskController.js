
const Task = require("../models/Task");

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Pending", "In Progress", "Completed"];

const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, category, priority, status, date } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        message: "Title cannot exceed 100 characters",
      });
    }

    if (typeof category !== "string" || !category.trim()) {
      return res.status(400).json({
        message: "Task category is required",
      });
    }

    if (priority !== undefined && !PRIORITIES.includes(priority)) {
      return res.status(400).json({
        message: "Invalid priority. Must be one of: Low, Medium, High.",
      });
    }

    if (status !== undefined && !STATUSES.includes(status)) {
      return res.status(400).json({
        message: "Invalid status. Must be one of: Pending, In Progress, Completed.",
      });
    }

    if (date !== undefined && typeof date !== "string") {
      return res.status(400).json({
        message: "Invalid date. Must be a string.",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      category: category.trim(),
      priority,
      status,
      date,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    // Allow updates only to approved fields.
    const allowedFields = ["title", "category", "priority", "status", "date"];
    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    // Validate title only when provided.
    if (updateData.title !== undefined) {
      if (
        typeof updateData.title !== "string" ||
        !updateData.title.trim()
      ) {
        return res.status(400).json({
          message: "Task title is required",
        });
      }

      if (updateData.title.trim().length > 100) {
        return res.status(400).json({
          message: "Title cannot exceed 100 characters",
        });
      }

      updateData.title = updateData.title.trim();
    }

    // Validate category only when provided.
    if (updateData.category !== undefined) {
      if (
        typeof updateData.category !== "string" ||
        !updateData.category.trim()
      ) {
        return res.status(400).json({
          message: "Task category is required",
        });
      }

      updateData.category = updateData.category.trim();
    }

    if (
      updateData.priority !== undefined &&
      !PRIORITIES.includes(updateData.priority)
    ) {
      return res.status(400).json({
        message: "Invalid priority. Must be one of: Low, Medium, High.",
      });
    }

    if (
      updateData.status !== undefined &&
      !STATUSES.includes(updateData.status)
    ) {
      return res.status(400).json({
        message: "Invalid status. Must be one of: Pending, In Progress, Completed.",
      });
    }

    if (
      updateData.date !== undefined &&
      typeof updateData.date !== "string"
    ) {
      return res.status(400).json({
        message: "Invalid date. Must be a string.",
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
