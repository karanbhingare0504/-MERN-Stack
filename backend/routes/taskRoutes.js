
// const express = require("express");
// const router = express.Router();

// const Task = require("../models/Task");

// // GET all tasks
// router.get("/", async (req, res) => {
//   try {
//     const tasks = await Task.find().sort({ createdAt: -1 });
//     res.json(tasks);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // ADD task
// router.post("/", async (req, res) => {
//   try {
//     const { title, description, priority, status, dueDate } = req.body;

//     if (!title || !title.trim()) {
//       return res.status(400).json({
//         message: "Task title is required"
//       });
//     }

//     const task = await Task.create({
//       title,
//       description,
//       priority,
//       status,
//       dueDate: dueDate || null
//     });

//     res.status(201).json(task);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // UPDATE task
// router.put("/:id", async (req, res) => {
//   try {
//     const task = await Task.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     );

//     if (!task) {
//       return res.status(404).json({
//         message: "Task not found"
//       });
//     }

//     res.json(task);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // DELETE task
// router.delete("/:id", async (req, res) => {
//   try {
//     const task = await Task.findByIdAndDelete(req.params.id);

//     if (!task) {
//       return res.status(404).json({
//         message: "Task not found"
//       });
//     }

//     res.json({ message: "Task deleted successfully" });
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// module.exports = router;











const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Task = require("../models/Task");

// GET ALL TASKS
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
      error: error.message
    });
  }
});

// ADD NEW TASK
router.post("/", async (req, res) => {
  try {
    const { title, description, priority, status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      priority,
      status,
      dueDate: dueDate || null
    });

    res.status(201).json({
      success: true,
      message: "Task added successfully",
      task
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add task",
      error: error.message
    });
  }
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Task ID"
      });
    }

    if (req.body.title !== undefined &&
        !req.body.title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title cannot be empty"
      });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update task",
      error: error.message
    });
  }
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Task ID"
      });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete task",
      error: error.message
    });
  }
});

module.exports = router;

