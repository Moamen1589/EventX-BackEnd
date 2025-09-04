const expressAsyncHandler = require("express-async-handler");
const Events = require("../Models/EventsModel");
const generateUniqueRandomId = require("../utils/generateRandomId");

const getAllEvents = expressAsyncHandler(async (req, res) => {
  const { name, date, latest } = req.query;

  const filter = {};
  if (name) filter.event_name = { $regex: name, $options: "i" };
  if (date) filter.event_date = date;
  let events
  if (latest) {
    events = await Events.findOne().sort({ createdAt: -1 });
  } else {
    events = await Events.find(filter);
  }
  res.json({ data: events });
});

const eventById = expressAsyncHandler(async (req, res) => {
  const eventId = req.params.eventId;
  const event = await Events.findOne({ id: eventId })
  res.json({ data: [event] });
});

const addEvent = expressAsyncHandler(async (req, res) => {
  const {
    event_name,
    event_date,
    event_venue,
    event_time,
    description,
    ticket_price,
    seat_amount,
    available_seats,
    popularity,
    seat_allocation,
    tags,
    expected_attendance
  } = req.body;

  const missingFields = [];

  if (!event_name) missingFields.push("event_name");
  if (!event_date) missingFields.push("event_date");
  if (!event_venue) missingFields.push("Event_venue");
  if (!event_time) missingFields.push("event_time");
  if (!description) missingFields.push("description");
  if (!ticket_price) missingFields.push("ticket_price");
  if (!seat_amount) missingFields.push("seat_amount");
  if (!available_seats) missingFields.push("available_seats");
  if (!popularity) missingFields.push("popularity");
  if (!tags) missingFields.push("tags");
  if (!expected_attendance) missingFields.push("expected_attendance");

  if (!Array.isArray(seat_allocation) || seat_allocation.length === 0) {
    missingFields.push("seat_allocation");
  }

  if (missingFields.length > 0) {
    return res.status(400).json({
      message:
        missingFields.length > 1
          ? `${missingFields.join(" and ")} are required`
          : `${missingFields.join()} is required`,
    });
  }

  const sameEvent = await Events.findOne({ event_name: event_name?.trim() });
  if (sameEvent) {
    return res.status(400).json({ message: "Event already exists" });
  }

  const generateId = await generateUniqueRandomId();

  await Events.create({
    id: generateId,
    event_name,
    event_date,
    event_venue,
    event_time,
    description,
    ticket_price,
    seat_amount,
    available_seats,
    popularity,
    seat_allocation,
    tags,
    expected_attendance,
  });

  const allEvents = await Events.find();

  return res.status(201).json({ message: "Event created successfully", data: allEvents });
});

const updateEvent = expressAsyncHandler(async (req, res) => {
  const {
    event_name,
    event_date,
    event_venue,
    event_time,
    description,
    ticket_price,
    seat_amount,
    available_seats,
    popularity,
    seat_allocation,
    tags,
    expected_attendance
  } = req.body;
  const { eventId } = req.params;
  if (!eventId) {
    return res.json({ message: "id is required" })
  }


  const updatedEvent = await Events.findOneAndUpdate(
    { id: eventId },
    {
      event_name,
      event_date,
      event_venue,
      event_time,
      description,
      ticket_price,
      seat_amount,
      available_seats,
      popularity,
      seat_allocation,
      tags,
      expected_attendance
    },
    { new: true, runValidators: true }
  );

  if (!updatedEvent) {
    return res.status(404).json({ message: { error: "event Not Found" } });
  }

const events = await Events.find()
  res.status(200).json({
    message: "event updated successfully",
    data: events
  });
});


const deleteEvent = expressAsyncHandler(async (req, res) => {
  const eventsId = req.params.eventId
  await Events.deleteOne({ id: eventsId });
  const findEvents = await Events.find()
  res.json({ message: "event deleted successfully", data: findEvents });
});

const adminHomeData = expressAsyncHandler(async (req, res) => {
  const events = await Events.find()
  const eventsLength = events.length
  res.json({
    data: {
      statNumbers: {
        events_numbers: eventsLength
      }
    }
  })
})

module.exports = {
  getAllEvents,
  addEvent,
  updateEvent,
  eventById,
  deleteEvent,
  adminHomeData
};
