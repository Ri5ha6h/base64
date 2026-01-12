import { Buffer } from "node:buffer";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function getBase64Size(base64String: string) {
  const bytes = Buffer.from(base64String, "base64").length;
  return {
    bytes,
    kb: bytes / 1024,
    mb: bytes / (1024 * 1024),
    gb: bytes / (1024 * 1024 * 1024),
    tb: bytes / (1024 * 1024 * 1024 * 1024),
  };
}

const baseString = fs.readFileSync(path.join(__dirname, "base64String.txt"), "utf8");
const size = getBase64Size(baseString);

const resultDir = path.join(__dirname, "base64Result");
if (!fs.existsSync(resultDir)) {
  fs.mkdirSync(resultDir, { recursive: true });
}

const timestamp = Date.now();
const filename = `base64${timestamp}.txt`;
const filepath = path.join(resultDir, filename);
fs.writeFileSync(filepath, JSON.stringify(size, null, 2));