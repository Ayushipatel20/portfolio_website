import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { projects as defaultProjects, certificates as defaultCertificates } from "./portfolio";

const dbPath = path.resolve(process.cwd(), "src/lib/portfolio-db.json");
const tmpDbPath = path.join(os.tmpdir(), "portfolio-db.json");

let inMemoryDb: { projects: any[]; certificates: any[] } | null = null;

export function readPortfolioDb() {
  if (inMemoryDb) {
    return inMemoryDb;
  }

  try {
    if (fs.existsSync(tmpDbPath)) {
      const data = fs.readFileSync(tmpDbPath, "utf-8");
      inMemoryDb = JSON.parse(data);
      return inMemoryDb;
    }
  } catch (error) {
    console.error("Failed to read from tmp db path:", error);
  }

  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, "utf-8");
      inMemoryDb = JSON.parse(data);
      return inMemoryDb;
    }
  } catch (error) {
    console.error("Failed to read database file:", error);
  }

  const defaultData = {
    projects: defaultProjects,
    certificates: defaultCertificates
  };
  inMemoryDb = defaultData;
  return defaultData;
}

export function writePortfolioDb(data: any) {
  inMemoryDb = data;

  try {
    fs.writeFileSync(tmpDbPath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.warn("Failed to write to tmp db path:", error);
  }

  try {
    const parentDir = path.dirname(dbPath);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error: any) {
    console.warn("Read-only filesystem detected on serverless runtime:", error?.message);
  }
  return true;
}

export function saveUploadedImage(base64Data: string, filename: string, folder: "projects" | "certificates") {
  try {
    const cleanBase64 = base64Data.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(cleanBase64, "base64");
    
    const targetDir = path.resolve(process.cwd(), "public", folder);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    const filePath = path.join(targetDir, filename);
    fs.writeFileSync(filePath, buffer);
    return `/${folder}/${filename}`;
  } catch (error) {
    console.warn("Failed to save image file to public dir on serverless, returning base64 data URL:", error);
    return base64Data.startsWith("data:") ? base64Data : `data:image/png;base64,${base64Data}`;
  }
}

