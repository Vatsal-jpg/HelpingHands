// services/eventService.js
import Event from "../models/Event.js";


class EventService {
  async createEvent(data) {
    const event = new Event(data);
    await event.save();
    return event;
  }

  async getAllEvents(filter = {}) {
    return await Event.find(filter).populate("organizer", "name email");
  }

  async getEventById(eventId) {
    const event = await Event.findById(eventId).populate("organizer", "name email");
    if (!event) throw new Error("Event not found");
    return event;
  }

  async updateEvent(eventId, updates) {
    const event = await Event.findByIdAndUpdate(eventId, updates, { new: true });
    if (!event) throw new Error("Event not found");
    return event;
  }

  async deleteEvent(eventId) {
    const event = await Event.findByIdAndDelete(eventId);
    if (!event) throw new Error("Event not found");
    return event;
  }

  // For NGOs or Companies to track registrations
  async getEventRegistrationCount(eventId) {
    const event = await Event.findById(eventId);
    if (!event) throw new Error("Event not found");

    // Assuming you store registered users somewhere
    // Replace this with actual registration collection query
    const registrations = await Registration.countDocuments({ event: eventId });
    return { eventId, registrations };
  }
}

export default new EventService();
