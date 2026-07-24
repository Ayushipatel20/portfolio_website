const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Configure NodeMailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message, date_time, user_agent } = req.body;
  
  // Basic validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Name, email, subject, and message are required.' });
  }

  // Get IP address
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'Unknown IP';

  try {
    // 1. Email sent to portfolio owner (Ayushi)
    const mailToOwner = {
      from: `"${name}" <${email}>`,
      to: process.env.EMAIL_USER, // send to your own email
      replyTo: email,
      subject: `🚀 New Portfolio Contact Form Submission`,
      text: `New contact form submission received.

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Subject: ${subject}

Message:
${message}

Submitted At:
${date_time || new Date().toLocaleString()}

IP Address:
${ip}

Browser:
${user_agent || 'Unknown'}
`
    };

    // 2. Auto-reply confirmation sent to the user
    const mailToUser = {
      from: `"Ayushi Patel" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Thank you for contacting Ayushi Patel`,
      text: `Thank you for reaching out! I have received your message and will get back to you as soon as possible.
      
Best regards,
Ayushi Patel`
    };

    // Send emails
    await transporter.sendMail(mailToOwner);
    await transporter.sendMail(mailToUser);

    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
