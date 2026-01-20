import sharp from "sharp";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { writeFileSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const publicDir = join(__dirname, "..", "public");

async function generateFavicons() {
  const logoPath = join(publicDir, "logo-icon.png");

  // Generate different sizes for favicon
  const sizes = [16, 32, 48];
  const buffers = await Promise.all(
    sizes.map((size) =>
      sharp(logoPath)
        .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer(),
    ),
  );

  // Generate 32x32 PNG as favicon (browsers support PNG favicons)
  await sharp(logoPath)
    .resize(32, 32, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(join(publicDir, "favicon.png"));

  // Generate 180x180 for Apple touch icon
  await sharp(logoPath)
    .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 1 } })
    .png()
    .toFile(join(publicDir, "apple-touch-icon.png"));

  // Generate 512x512 for PWA
  await sharp(logoPath)
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 1 } })
    .png()
    .toFile(join(publicDir, "icon-512.png"));

  console.log("✓ Favicons generated successfully!");
}

generateFavicons().catch(console.error);
