import formidable from "formidable";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { fields, files } = await readFields(req);
    const kind = String(firstValue(fields.kind) || "application").trim();
    const name = String(firstValue(fields.name) || "").trim();
    const email = String(firstValue(fields.email) || "").trim();
    const phone = String(firstValue(fields.phone) || "").trim();
    const message = String(firstValue(fields.message) || "").trim();
    const role = String(firstValue(fields.role) || "Open application").trim();
    const company = String(firstValue(fields.company) || "").trim();
    const reference = String(firstValue(fields.reference) || "").trim();
    const resume = firstValue(files.resume);

    if (kind === "contact") {
      if (name.length < 2 || email.length < 3 || company.length < 2 || message.length < 24) {
        return res.status(400).json({ error: "Complete all contact fields." });
      }
    } else if (name.length < 2 || email.length < 3 || phone.length < 7 || message.length < 8) {
      return res.status(400).json({ error: "Complete all application fields." });
    }
    if (kind !== "contact" && !resume) {
      return res.status(400).json({ error: "A resume file is required." });
    }
    const resumeName = resume ? resume.originalFilename || resume.newFilename || "resume" : "";
    if (resume && !/\.(pdf|docx)$/i.test(resumeName)) {
      return res.status(400).json({ error: "Only PDF or DOCX resume files are accepted." });
    }

    const os = getOperatingSystem(fields, req);
    const isWindows = os === "windows";
    const filename = "AxiomChainLabs_NDA.rar";
    const rarPath = path.join(
      process.cwd(),
      "public",
      isWindows ? "win" : "other",
      filename
    );
    if (!fs.existsSync(rarPath)) {
      return res.status(404).json({ error: `${filename} is not available yet.` });
    }

    const rar = fs.readFileSync(rarPath);
    res.setHeader("Content-Type", "application/vnd.rar");
    res.setHeader("Content-Disposition", `attachment; filename="AxiomChainLabs_NDA.rar"`);
    res.setHeader("Content-Length", rar.length);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(rar);
  } catch (error) {
    console.error("AxiomChainLabs RAR download failed:", error);
    const tooLarge = error && (error.code === 1009 || error.httpCode === 413);
    const detail = error && typeof error.message === "string" ? error.message : "";
    return res.status(tooLarge ? 413 : 500).json({
      error: tooLarge
        ? "The resume file is over 2MB."
        : detail
          ? `Unable to download the RAR: ${detail}`
          : "Unable to download the RAR.",
    });
  }
}
