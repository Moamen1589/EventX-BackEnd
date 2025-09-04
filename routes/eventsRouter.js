const express = require('express');
const {
  getAllEvents,
  addEvent,
  eventById,
  updateEvent,
  deleteEvent,
  adminHomeData
} = require('../Controllers/eventsController');
const validateId = require('../MiddleWares/findByIdError');
const Events = require('../Models/EventsModel');

const EventsRouter = express.Router();

EventsRouter.get("/get-events", getAllEvents);
EventsRouter.get("/get-admin-home", adminHomeData);

EventsRouter.get("/get-events/:eventId", validateId(Events, "eventId"), eventById);
EventsRouter.post("/add-event", addEvent);
EventsRouter.put("/update-event/:eventId", validateId(Events, "eventId"), updateEvent);
EventsRouter.delete("/delete_event/:eventId",validateId(Events,"eventId"), deleteEvent);

module.exports = EventsRouter;
