// pages/api/send-email.js

const nodemailer = await import('nodemailer');

async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body;

    // Create a transporter object using the default SMTP transport
    const transporter = nodemailer.createTransport({
      service: 'Gmail', // You can also use other services like SMTP or SendGrid
      auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASS, // Your email password or App Password (for Gmail)
      },
    });

    // Define email options
    const mailOptions = {
      from: email,
      to: process.env.RECIPIENT_EMAIL, // The recipient email address
      subject: 'New Contact Form Submission',
      text: `You have a new contact form submission from ${name} (${email}).\n\nMessage:\n${message}`,
    };

    try {
      await transporter.sendMail(mailOptions);
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  } else {
    // Handles any non-POST request
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}

// Use ES6 export default instead of module.exports
export default handler;
