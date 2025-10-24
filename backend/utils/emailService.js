import nodemailer from 'nodemailer';

let transporter;

const setupTransporter = async () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    // Use Gmail SMTP
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    console.log('Gmail SMTP transporter set up');
  } else {
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    console.log('Ethereal account created:', testAccount);
  }
};

setupTransporter();

export const sendOTP = async (email, otp) => {
  if (!transporter) await setupTransporter();
  const fromEmail = process.env.EMAIL_USER || transporter.options.auth.user;
  const mailOptions = {
    from: fromEmail,
    to: email,
    subject: 'Your OTP Code',
    text: `Your OTP code is ${otp}. It expires in 10 minutes.`
  };
  console.log('Sending OTP to email:', email);
  const info = await transporter.sendMail(mailOptions);
  console.log('OTP sent:', info.messageId);
  if (!process.env.EMAIL_USER) {
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  }
};
