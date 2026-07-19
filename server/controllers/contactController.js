import nodemailer from 'nodemailer';

/**
 * Controller to handle sending contact emails via Nodemailer
 */
export const handleContactSubmit = async (req, res) => {
  const { name, email, subject, message } = req.body;

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  // Fallback recipient to the default in contact.html if not overridden in env
  const emailReceiver = process.env.EMAIL_RECEIVER || 'shreya.g6654@gmail.com';

  // Fallback/Warning for developers who haven't populated .env yet
  if (!emailUser || !emailPass) {
    console.warn('WARNING: SMTP credentials (EMAIL_USER/EMAIL_PASS) are not defined in the backend .env file.');
    return res.status(500).json({
      success: false,
      message: 'Server mail configuration is incomplete. Please set EMAIL_USER and EMAIL_PASS in your environment.'
    });
  }

  // Create Nodemailer Transporter
  // Using Gmail by default, but customizable via environment variables
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT || '587', 10),
    secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: emailUser,
      pass: emailPass
    }
  });

  // Setup email options
  const mailOptions = {
    // Send from authenticated SMTP user to avoid spoofing rejections, but display client name
    from: `"${name}" <${emailUser}>`,
    replyTo: email, // Direct reply queries back to the client email
    to: emailReceiver,
    subject: `Portfolio Contact: ${subject}`,
    text: `You have received a new contact message from your portfolio website:

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; line-height: 1.6; border: 1px solid #ddd; border-radius: 8px; max-width: 600px;">
        <h2 style="color: #4fa3f7; border-bottom: 2px solid #f0f0f0; padding-bottom: 10px; margin-top: 0;">
          Portfolio Message Received 🎮
        </h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #4fa3f7;">${email}</a></p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; border-left: 4px solid #6c63ff;">
          <p style="margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully!'
    });
  } catch (error) {
    console.error('Nodemailer Transporter Error:', error);
    return res.status(500).json({
      success: false,
      message: 'The email could not be sent. Please check SMTP server settings.'
    });
  }
};
