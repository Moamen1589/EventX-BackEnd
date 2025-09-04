const mongoose = require("mongoose");
require("dotenv").config();

const usersUrl = `${process.env.db_string}users`;
const OTPConnection = mongoose.createConnection(usersUrl);

const tempSchema = new mongoose.Schema({}, { strict: false });

const temp = OTPConnection.model("temp", tempSchema);

module.exports = temp;
