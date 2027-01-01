import express from "express";
import nodemailer from "nodemailer";
import { rateLimit } from "express-rate-limit";
import dns from "node:dns";

// Use Google's DNS resolver for local Gmail SMTP.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many messages. Please try again later.",
  },
});

const escapeHtml = (value) => {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(/[&<>"']/g, (character) => entities[character]);
};

const sendWithBrevo = async ({
  sender,
  receiver,
  replyTo,
  subject,
  text,
  html,
}) => {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: "Portfolio Contact Form",
        email: sender,
      },
      to: [
        {
          email: receiver,
        },
      ],
      replyTo: {
        email: replyTo,
      },
      subject,
      textContent: text,
      htmlContent: html,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const errorDetails = await response.text();

    console.error("Brevo API error:", response.status, errorDetails);

    throw new Error("Brevo email delivery failed.");
  }
};

const sendWithGmail = async ({
  sender,
  password,
  receiver,
  replyTo,
  subject,
  text,
  html,
}) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    connectionTimeout: 30000,
    greetingTimeout: 30000,
    socketTimeout: 60000,
    auth: {
      user: sender,
      pass: password,
    },
    tls: {
      servername: "smtp.gmail.com",
      minVersion: "TLSv1.2",
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact Form" <${sender}>`,
    to: receiver,
    replyTo,
    subject,
    text,
    html,
  });

  transporter.close();
};

router.post("/", contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    // Validate required fields.
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Validate field lengths.
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // Validate email address.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail) || /[\r\n]/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const {
      EMAIL_USER,
      EMAIL_PASS,
      CONTACT_RECEIVER,
      BREVO_API_KEY,
      NODE_ENV,
    } = process.env;

    const isProduction = NODE_ENV === "production";

    // Common email configuration.
    if (!EMAIL_USER || !CONTACT_RECEIVER) {
      console.error("Contact email configuration is missing.");

      return res.status(503).json({
        success: false,
        message: "Contact service is temporarily unavailable.",
      });
    }

    // Production requires Brevo API credentials.
    if (isProduction && !BREVO_API_KEY) {
      console.error("Brevo API configuration is missing.");

      return res.status(503).json({
        success: false,
        message: "Contact service is temporarily unavailable.",
      });
    }

    // Local development requires Gmail credentials.
    if (!isProduction && !EMAIL_PASS) {
      console.error("Gmail SMTP configuration is missing.");

      return res.status(503).json({
        success: false,
        message: "Contact service is temporarily unavailable.",
      });
    }

    // Sanitize content for HTML email.
    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage);

    const emailSubject = `Portfolio Contact: ${cleanSubject}`;

    const emailText = `
New message from your portfolio website.

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
    `;

    const emailHtml = `
      <h2>New Portfolio Contact Message</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      <h3>Message</h3>
      <p>${safeMessage.replace(/\n/g, "<br>")}</p>
    `;

    const emailData = {
      sender: EMAIL_USER,
      receiver: CONTACT_RECEIVER,
      replyTo: cleanEmail,
      subject: emailSubject,
      text: emailText,
      html: emailHtml,
    };

    // Use Brevo HTTPS API in production.
    if (isProduction) {
      await sendWithBrevo({
        ...emailData,
      });

      console.log("Contact email sent successfully using Brevo.");
    } else {
      // Use existing Gmail SMTP locally.
      await sendWithGmail({
        ...emailData,
        password: EMAIL_PASS,
      });

      console.log("Contact email sent successfully using Gmail.");
    }

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact form error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send your message. Please try again later.",
    });
  }
});

export default router;