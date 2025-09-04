const mongoose = require("mongoose");
require("dotenv").config();

const eventsUrl = `${process.env.db_string}Events`;
const eventsConnection = mongoose.createConnection(eventsUrl);

const eventsSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true
  },
  event_name: {
    type: String,
    required: true,
  },
  event_date: {
    type: Date,
    required: true,
  },
  event_venue: {
    type: String,
    required: true,
  },
  event_time: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  ticket_price: {
    type: String,
    required: true,
  },
  seat_amount: {
    type: String,
    required: true,
  },
  available_seats: {
    type: String,
    required: true,
  },
  popularity: {
    type: String,
    required: true,
  },
  seat_allocation: {
    type: Array,
    default: [],
    required: true,
  },
  tags: {
    type: String,
    required: true,
  },
  expected_attendance: {
    type: String,
    required: true,
  },
}, { timestamps: true });


eventsSchema.set('toJSON', {
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const events = eventsConnection.model("events", eventsSchema);

module.exports = events;
