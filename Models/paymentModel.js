const mongoose = require("mongoose");
require("dotenv").config();

const events = `${process.env.db_string}Events`;
const eventsConnection = mongoose.createConnection(events);

const paySchema = new mongoose.Schema({
    eventId: {
        type: Number
    },
    email: {
        type:String
    }

});
qrSchema.set('toJSON', {
    transform: function (doc, ret) {
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});

const payment = eventsConnection.model("payment", paySchema);

module.exports = payment;
