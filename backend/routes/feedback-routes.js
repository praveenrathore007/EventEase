
import express from "express";
import Feedback from "../models/feedback.model.js";

const router = express.Router();

// POST - Submit Feedback
router.post("/", async (req, res) => {
  try {
    const { name, email, event, message } = req.body;

    const newFeedback = await Feedback.create({
      name,
      email,
      event,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully!",
      feedback: newFeedback,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET - Get All Feedback
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      feedbacks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
