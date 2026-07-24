import { createServerFn } from "@tanstack/react-start";

export const getPortfolioData = createServerFn({ method: "GET" })
  .handler(async () => {
    const { readPortfolioDb } = await import("./db.server");
    return readPortfolioDb();
  });

export const updatePortfolioData = createServerFn({ method: "POST" })
  .validator((data: any) => data)
  .handler(async ({ data }) => {
    const { writePortfolioDb } = await import("./db.server");
    return writePortfolioDb(data);
  });

export const uploadImage = createServerFn({ method: "POST" })
  .validator((data: { base64Data: string; filename: string; folder: "projects" | "certificates" }) => data)
  .handler(async ({ data }) => {
    const { saveUploadedImage } = await import("./db.server");
    const path = saveUploadedImage(data.base64Data, data.filename, data.folder);
    return { path };
  });
