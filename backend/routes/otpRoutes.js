import express from 'express';
import { sendOTP } from '../utils/emailService.js';
import User from '../models/User.js';
const router = express.Router();

router.post('/send-otp', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    res.json({ message: "OTP generated", otp });
  } catch (err) {
    console.error("OTP Generation Error:", err);
    res.status(500).json({ message: "Failed to generate OTP" });
  }
});

export default router;
