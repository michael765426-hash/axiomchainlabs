import formidable from "formidable";
import fs from "fs";
import nodemailer from "nodemailer";

export const config = {
  api: {
    bodyParser: false,
  },
};

const MAIL_TO = process.env.MAIL_TO || "hello@axiomchainlabs.app";

function readFields(req) {
  return new Promise((resolve, reject) => {
    const form = formidable({
      multiples: false,
      maxFileSize: 2 * 1024 * 1024,
    });

    form.parse(req, (error, fields, files) => {
      if (error) reject(error);
      else resolve({ fields, files });
    });
  });
}

function firstValue(value) {
  return Array.isArray(value) ? value[0] : value;
}

function digits(value) {
  return String(value || "").replace(/\D/g, "");
}

function mailer() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function safeName(value) {
  return String(value || "resume")
    .replace(/[^\w.\- ]+/g, "_")
    .slice(0, 80);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let resumePath = "";
  try {
    const { fields, files } = await readFields(req);
    const kind = String(firstValue(fields.kind) || "application").trim();
    const name = String(firstValue(fields.name) || "").trim();
    const email = String(firstValue(fields.email) || "").trim();
    const phone = String(firstValue(fields.phone) || "").trim();
    const message = String(firstValue(fields.message) || "").trim();
    const role = String(firstValue(fields.role) || "Open application").trim().slice(0, 120);
    const company = String(firstValue(fields.company) || "").trim();
    const reference = String(firstValue(fields.reference) || "").trim().slice(0, 40);
    const resume = firstValue(files.resume);
    if (resume && resume.filepath) resumePath = resume.filepath;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Use an email we can reach." });
    }

    const phoneDigits = digits(phone);
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return res.status(400).json({ error: "A phone number is required." });
    }

    if (kind === "contact") {
      if (name.length < 2 || company.length < 2 || message.length < 24) {
        return res.status(400).json({ error: "Complete all contact fields." });
      }
    } else {
      if (name.length < 2 || message.length < 8) {
        return res.status(400).json({ error: "Complete all application fields." });
      }
      if (!resume) {
        return res.status(400).json({ error: "A resume file is required." });
      }
      const resumeName = resume.originalFilename || resume.newFilename || "resume";
      if (!/\.(pdf|docx)$/i.test(resumeName)) {
        return res.status(400).json({ error: "Only PDF or DOCX resume files are accepted." });
      }
    }

    const transport = mailer();
    if (!transport) {
      return res.status(503).json({
        error: "Mail is not set up on the server yet. Write to " + MAIL_TO + ".",
      });
    }

    const from = process.env.MAIL_FROM || process.env.SMTP_USER;
    const attachments = [];
    if (resume && resume.filepath) {
      attachments.push({
        filename: safeName(resume.originalFilename || "resume"),
        content: fs.readFileSync(resume.filepath),
      });
    }

    const subject =
      kind === "contact"
        ? "New brief from " + name + (company ? " (" + company + ")" : "") + (reference ? " [" + reference + "]" : "")
        : "Application: " + role + " — " + name;

    const lines =
      kind === "contact"
        ? [
            "New contact brief",
            reference ? "Reference: " + reference : "",
            "",
            "Name: " + name,
            "Email: " + email,
            "Phone: " + phone,
            "Company: " + company,
            "",
            message,
          ]
        : [
            "New application",
            "",
            "Role: " + role,
            "Name: " + name,
            "Email: " + email,
            "Phone: " + phone,
            "",
            message,
          ];

    await transport.sendMail({
      from,
      to: MAIL_TO,
      replyTo: email,
      subject: subject.slice(0, 180),
      text: lines.join("\n"),
      attachments,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("AxiomChainLabs mail failed:", error && error.message);
    const tooLarge = error && (error.code === 1009 || error.httpCode === 413);
    return res.status(tooLarge ? 413 : 500).json({
      error: tooLarge
        ? "The resume file is over 2MB."
        : "The note did not send. Try again in a moment.",
    });
  } finally {
    if (resumePath) fs.unlink(resumePath, function () {});
  }
}
