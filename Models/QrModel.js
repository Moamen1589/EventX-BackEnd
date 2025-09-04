const mongoose = require("mongoose");
require("dotenv").config();

const events = `${process.env.db_string}Events`;
const eventsConnection = mongoose.createConnection(events);

const qrSchema = new mongoose.Schema({
    scanned: {
        type: Boolean,
        default: false
    },
    eventId: {
        type: Number
    },
    email: {
        type: String
    },
    events: {
        type: Array
    }

});
qrSchema.set('toJSON', {
    transform: function (doc, ret) {
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});

const qr = eventsConnection.model("qr", qrSchema);

module.exports = qr;
