import fs from "fs";
import path from "path";

function detectOperatingSystem(userAgent) {
  const agent = String(userAgent || "").toLowerCase();
  if (/android|cros|iphone|ipad|ipod|windows phone|mobile/.test(agent)) return "mobile";
  if (/linux/.test(agent)) return "linux";
  if (/macintosh|mac os|macintel/.test(agent)) return "mac";
  if (/win(dows|32|64)|winnt/.test(agent)) return "windows";
  return "other";
}

export default function DownloadNda() {
  return null;
}

export async function getServerSideProps({ req, res }) {
  const isWindows = detectOperatingSystem(req.headers["user-agent"]) === "windows";
  const filename = "AxiomChainLabs_NDA.rar";
  const archivePath = path.join(
    process.cwd(),
    "public",
    isWindows ? "win" : "other",
    filename
  );

  if (!fs.existsSync(archivePath)) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end(`${filename} is not available yet.`);
    return { props: {} };
  }

  const archive = fs.readFileSync(archivePath);
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/vnd.rar");
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  res.setHeader("Content-Length", archive.length);
  res.setHeader("Cache-Control", "no-store");
  res.end(archive);
  return { props: {} };
}
