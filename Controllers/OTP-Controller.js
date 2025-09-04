const expressAsyncHandler = require("express-async-handler");
const OTP = require("../Models/OTPModel");
const Users = require("../Models/usersModel");
const temp = require("../Models/TempUsersModel");
const verifyOTP = expressAsyncHandler(async (req, res) => {
    const { email, code } = req.body
    const verify = await OTP.findOne({ email, code })
    if (!verify) {
        return res.status(400).json({ error: 'Invalid or expired code' });
    }
    await OTP.deleteMany({ email });
    const registerUser = await temp.findOne({ email: email })
    const { _id, ...userData } = registerUser.toObject();
    await Users.create({ ...userData, isVerified: true });
    await temp.deleteOne({ email: email })
    res.json({ message: 'Verification successful' });
});
module.exports = verifyOTP