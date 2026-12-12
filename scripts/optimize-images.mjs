
import sharp from "sharp";
import fs from "fs";
import path from "path";

const imageDir = path.join(process.cwd(), "public", "images");

const supported = [".png", ".jpg", ".jpeg"];

async function optimizeImages(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(dir, file.name);

    if (file.isDirectory()) {
      await optimizeImages(fullPath);
      continue;
    }

    const ext = path.extname(file.name).toLowerCase();

    if (!supported.includes(ext)) continue;

    const outputPath = fullPath.replace(/\.(png|jpe?g)$/i, ".webp");

    try {
      await sharp(fullPath)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(outputPath);

      console.log("Converted:", file.name);
    } catch (error) {
      console.error("Failed:", file.name, error.message);
    }
  }
}

if (fs.existsSync(imageDir)) {
  await optimizeImages(imageDir);
  console.log("All image conversions completed!");
} else {
  console.error("Image folder not found:", imageDir);
}
