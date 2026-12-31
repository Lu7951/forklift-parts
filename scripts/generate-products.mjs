import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const productsDir = path.join(root, "public", "products");
const outDir = path.join(root, "src", "data");
const outFile = path.join(outDir, "photo-products.json");

const brandNames = {
  TOYOTA: "Toyota",
  MITSUBISHI: "Mitsubishi",
  KOMATSU: "Komatsu",
  NISSAN: "Nissan",
  TCM: "TCM",
  LINDE: "Linde",
};

// Images already used by hand-written products in src/app/page.tsx
const manualImages = new Set(["/products/TOYOTA/32630-23330-71.jpg"]);

const items = [];
if (fs.existsSync(productsDir)) {
  for (const dir of fs.readdirSync(productsDir).sort()) {
    const fullDir = path.join(productsDir, dir);
    if (!fs.statSync(fullDir).isDirectory()) continue;
    const brand = brandNames[dir.toUpperCase()] ?? dir;
    for (const file of fs.readdirSync(fullDir).sort()) {
      if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
      const image = `/products/${dir}/${file}`;
      if (manualImages.has(image)) continue;
      const stem = file.replace(/\.[^.]+$/, "");
      const partNo = stem.match(/[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+/)?.[0] ?? stem;
      const view = stem.replace(partNo, "").replace(/[，,]/g, " ").replace(/\s+/g, " ").trim();
      items.push({
        name: `${brand} ${partNo}${view ? ` (${view})` : ""}`,
        sku: partNo,
        brand,
        model: view || partNo,
        price: "Ask for quote",
        tag: "Product photo",
        icon: "pump",
        image,
      });
    }
  }
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(items, null, 2) + "\n", "utf8");
console.log(`Generated ${items.length} photo products -> ${path.relative(root, outFile)}`);
