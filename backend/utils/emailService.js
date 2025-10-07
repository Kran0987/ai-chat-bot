import nodemailer from 'nodemailer';
import axios from "axios";

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendOTP = async (email, otp) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Your OTP Code',
    text: `Your OTP code is ${otp}. It expires in 10 minutes.`
  };
  await transporter.sendMail(mailOptions);
};

export const sendResetEmail = async (email, token) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Password Reset',
    text: `Click here to reset your password: http://localhost:3000/reset-password/${token}`
  };
  await transporter.sendMail(mailOptions);
};

export async function getAIResponse(message) {
  const apiKey = process.env.GEMINI_API_KEY;
  const url = process.env.GEMINI_API_URL;
  const res = await axios.post(url, {
    contents: [{ role: "user", parts: [{ text: message }] }]
  });
  return res.data.candidates[0]?.content?.parts[0]?.text || "Sorry, I couldn't understand.";
}
