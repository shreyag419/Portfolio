/**
 * Helper to escape HTML tags and characters to prevent XSS payloads
 */
const sanitizeInput = (val) => {
  if (typeof val !== 'string') return '';
  return val
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

/**
 * Contact Form Inputs Validation & Sanitization Middleware
 */
export const validateContactInputs = (req, res, next) => {
  let { name, email, subject, message } = req.body;
  const errors = {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.name = 'Name is required.';
  } else {
    req.body.name = sanitizeInput(name);
  }

  if (!email || typeof email !== 'string' || !email.trim()) {
    errors.email = 'Email is required.';
  } else {
    req.body.email = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!subject || typeof subject !== 'string' || !subject.trim()) {
    errors.subject = 'Subject is required.';
  } else {
    req.body.subject = sanitizeInput(subject);
  }

  if (!message || typeof message !== 'string' || !message.trim()) {
    errors.message = 'Message is required.';
  } else {
    req.body.message = sanitizeInput(message);
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors
    });
  }

  next();
};
