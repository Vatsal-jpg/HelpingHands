// controllers/eventController.js
import eventService from "../service/eventService.js";
import mongoose from "mongoose";
import Event from "../models/Event.js";
export const createEvent = async (req, res) => {
  try {
    const organizerId = req.ngo?._id || req.company?._id;
    const organizerModel = req.ngo ? "NGO" : req.company ? "Company" : null;

    if (!organizerId || !organizerModel) {
      return res.status(403).json({
        success: false,
        message: "Only NGOs or Companies can create events.",
      });
    }

    const event = await eventService.createEvent({
      ...req.body,
      organizer: organizerId,
      organizerModel,
    });

    res.status(201).json({ success: true, data: event });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};


export const getEvents = async (req, res) => {
  try {
    const events = await eventService.getAllEvents();
    res.status(200).json({ success: true, data: events });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getEventById = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Event ID",
      });
    }

    // Find event and populate organizer details
    const event = await Event.findById(eventId)
      .populate("organizer", "name email")
      .populate("registrations.user", "name email"); // shows Volunteer/Donor name & email if available

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Calculate registration count (only Registered users)
    const registrationCount = event.registrations.filter(
      (r) => r.status === "Registered"
    ).length;

    // Add count to response
    const eventResponse = {
      ...event.toObject(),
      totalRegistrations: registrationCount,
    };

    res.status(200).json({
      success: true,
      data: eventResponse,
    });
  } catch (error) {
    console.error("Error fetching event:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



export const updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    // Validate eventId format
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Event ID",
      });
    }

    // Find event first
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Identify requester (NGO or Company)
    const requesterId = req.ngo?._id || req.company?._id;
    const requesterModel = req.ngo ? "NGO" : req.company ? "Company" : null;

    // Verify ownership
    if (
      !requesterId ||
      !requesterModel ||
      event.organizer.toString() !== requesterId.toString() ||
      event.organizerModel !== requesterModel
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized to update this event",
      });
    }

    // Update event details
    const updatedEvent = await eventService.updateEvent(eventId, req.body);

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: updatedEvent,
    });
  } catch (error) {
    console.error("Error updating event:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error",
    });
  }
};


export const deleteEvent = async (req, res) => {
  try {
    await eventService.deleteEvent(req.params.eventId); // ← changed from req.params.id
    res.status(200).json({ success: true, message: "Event deleted successfully" });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};


export const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { userId, userModel } = req.body; // e.g. { "userId": "...", "userModel": "Volunteer" }

    if (!mongoose.Types.ObjectId.isValid(eventId) || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Event or User ID",
      });
    }

    if (!["Volunteer", "Donor"].includes(userModel)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user type. Must be Volunteer or Donor",
      });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check if already registered
    const alreadyRegistered = event.registrations.some(
      (r) => r.user.toString() === userId && r.userModel === userModel
    );
    if (alreadyRegistered) {
      return res.status(400).json({
        success: false,
        message: "User already registered for this event",
      });
    }

    // Add new registration
    event.registrations.push({ user: userId, userModel });
    await event.save();

    res.status(200).json({
      success: true,
      message: "User registered successfully",
      totalRegistrations: event.registrations.length,
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRegisteredEvents = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid User ID" });
    }

    const events = await Event.find({
      registrations: {
        $elemMatch: {
          user: userId,
          status: "Registered"
        }
      }
    })
    .populate("organizer", "name email") 
    .populate("registrations.user", "name email");

    res.status(200).json({ success: true, data: events });
  } catch (err) {
    console.error("Error fetching registered events:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};


export const cancelRegistration = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { userId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(eventId) || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid IDs" });
    }

    const event = await Event.findById(eventId);
    if (!event)
      return res.status(404).json({ success: false, message: "Event not found" });

    // REMOVE user from registrations
    event.registrations = event.registrations.filter(
      (r) => r.user.toString() !== userId
    );

    await event.save();

    res.status(200).json({ success: true, message: "Registration cancelled" });
  } catch (err) {
    console.error("Cancel error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

