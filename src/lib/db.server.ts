import fs from "node:fs";
import path from "node:path";
import { projects as defaultProjects, certificates as defaultCertificates } from "./portfolio";

const dbPath = path.resolve(process.cwd(), "src/lib/portfolio-db.json");

export function readPortfolioDb() {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Failed to read database file:", error);
  }
  
  // Write default data if not exists or error
  const defaultData = {
    projects: defaultProjects,
    certificates: defaultCertificates
  };
  try {
    const parentDir = path.dirname(dbPath);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(defaultData, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to initialize database file:", error);
  }
  return defaultData;
}

export function writePortfolioDb(data: any) {
  try {
    const parentDir = path.dirname(dbPath);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error: any) {
    console.error("Failed to write database file:", error);
    try {
      fs.writeFileSync(
        path.resolve(process.cwd(), "write-error.log"),
        `Error: ${error?.message || String(error)}\nStack: ${error?.stack || ""}`,
        "utf-8"
      );
    } catch (_) {}
    throw error;
  }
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
    console.error("Failed to save image:", error);
    throw new Error("Failed to save uploaded image on the server.");
  }
}
