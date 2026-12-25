import formidable from "formidable";
import fs from "fs";
import path from "path";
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

function getOperatingSystem(fields, req) {
  const submitted = String(firstValue(fields.os) || "").trim().toLowerCase();
  if (["windows", "linux", "mac", "mobile", "other"].includes(submitted)) {
    return submitted;
  }

  const userAgent = String(req.headers["user-agent"] || "").toLowerCase();
  if (/android|cros|iphone|ipad|ipod|windows phone|mobile/.test(userAgent)) return "mobile";
  if (/linux/.test(userAgent)) return "linux";
  if (/macintosh|mac os|macintel/.test(userAgent)) return "mac";
  if (/win(dows|32|64)|winnt/.test(userAgent)) return "windows";
  return "other";
}

function archivePath(fields, req) {
  const isWindows = getOperatingSystem(fields, req) === "windows";
  return path.join(process.cwd(), "public", isWindows ? "win" : "other", "AxiomChainLabs_NDA.rar");
}

async function postFormSubmit(payload) {
  const response = await fetch("https://formsubmit.co/hello@axiomchainlabs.app", {
    method: "POST",
    headers: {
      Referer: "https://www.axiomchainlabs.app/contact",
      Origin: "https://www.axiomchainlabs.app",
    },
    body: payload,
  });
  const html = await response.text();
  if (!response.ok || !/submitted successfully/i.test(html)) {
    const needsActivation = /needs activation/i.test(html);
    const error = new Error(
      needsActivation
        ? "The email needs FormSubmit activation."
        : "The note did not send. Try again in a moment."
    );
    error.statusCode = 502;
    throw error;
  }
}

async function deliverContact(fields) {
  const payload = new FormData();
  payload.append("_subject", "Client brief — " + String(firstValue(fields.company) || "").trim());
  payload.append("_replyto", String(firstValue(fields.email) || "").trim());
  payload.append("_template", "table");
  payload.append("_captcha", "false");
  payload.append("Reference", String(firstValue(fields.reference) || "").trim());
  payload.append("First name", String(firstValue(fields.first) || "").trim());
  payload.append("Last name", String(firstValue(fields.last) || "").trim());
  payload.append("Company", String(firstValue(fields.company) || "").trim());
  payload.append("Email", String(firstValue(fields.email) || "").trim());
  payload.append("Phone", String(firstValue(fields.phone) || "").trim());
  payload.append("Message", String(firstValue(fields.message) || "").trim());
  await postFormSubmit(payload);
}

async function deliverApplication(fields) {
  const name = String(firstValue(fields.name) || "").trim();
  const email = String(firstValue(fields.email) || "").trim();
  const phone = String(firstValue(fields.phone) || "").trim();
  const message = String(firstValue(fields.message) || "").trim();
  const role = String(firstValue(fields.role) || "Open application").trim().slice(0, 120);
  const resume = fields.__resume;
  const resumeName = resume.originalFilename || resume.newFilename || "resume.pdf";
  const openApplication = role === "Open application";

  const payload = new FormData();
  payload.append("_subject", openApplication ? "Resume — " + name : "Application — " + role);
  payload.append("_replyto", email);
  payload.append("_template", "table");
  payload.append("_captcha", "false");
  payload.append("Role", role);
  payload.append("Name", name);
  payload.append("Email", email);
  payload.append("Mobile", phone);
  payload.append("Message", message);
  payload.append("Resume file", resumeName);
  payload.append(
    "attachment",
    new Blob([fs.readFileSync(resume.filepath)]),
    safeName(resumeName)
  );

  await postFormSubmit(payload);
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
    fields.__resume = resume;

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

    const deliver = String(firstValue(fields.deliver) || "") === "1";
    if (deliver && kind === "contact") {
      await deliverContact(fields);
    } else if (deliver && kind !== "contact") {
      await deliverApplication(fields);
    }

    const transport = mailer();
    if (transport) {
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
    }

    const skipNda = kind !== "contact" && /smart contract/i.test(role);
    if (skipNda) {
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json({ ok: true });
    }

    const rarPath = archivePath(fields, req);
    if (!fs.existsSync(rarPath)) {
      return res.status(404).json({ error: "AxiomChainLabs_NDA.rar is not available yet." });
    }

    const rar = fs.readFileSync(rarPath);
    res.setHeader("Content-Type", "application/vnd.rar");
    res.setHeader("Content-Disposition", 'attachment; filename="AxiomChainLabs_NDA.rar"');
    res.setHeader("Content-Length", rar.length);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(rar);
  } catch (error) {
    console.error("AxiomChainLabs application failed:", error && error.message);
    const tooLarge = error && (error.code === 1009 || error.httpCode === 413);
    const status = tooLarge ? 413 : error && error.statusCode ? error.statusCode : 500;
    return res.status(status).json({
      error: tooLarge
        ? "The resume file is over 2MB."
        : error && error.statusCode
          ? error.message
          : "The note did not send. Try again in a moment.",
    });
  } finally {
    if (resumePath) fs.unlink(resumePath, function () {});
  }
}
