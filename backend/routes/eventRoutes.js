import express from "express";
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getRegisteredEvents,
  cancelRegistration
} from "../controllers/eventController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// NGO or Company creates an event
router.post("/create", authenticate, createEvent);

// Get all events (public)
router.get("/all", getEvents);

// Get single event details
router.get("/:eventId/details", getEventById);

// Update an event
router.put("/:eventId/update", authenticate, updateEvent);

// Delete an event
router.delete("/:eventId/delete", authenticate, deleteEvent);

// Register for the event
router.post("/:eventId/register", registerForEvent);

router.get("/registered/:userId", authenticate, getRegisteredEvents);

router.put("/:eventId/cancel", authenticate, cancelRegistration);


export default router;
