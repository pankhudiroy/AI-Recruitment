const fs = require("fs");
const path = require("path");

const dist = path.join(__dirname, "dist");
const files = [
  "index.html",
  "styles.css",
  "app.js",
  "jobs.js",
  "mock-tests.js",
  "bert-engine.js",
  "pdf-parser.js"
];

console.log("Building TalentFlow...");

// 1. Clean or create dist folder
if (fs.existsSync(dist)) {
  fs.rmSync(dist, { recursive: true, force: true });
}
fs.mkdirSync(dist);

// 2. Copy static assets
files.forEach((file) => {
  const src = path.join(__dirname, file);
  const dest = path.join(dist, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`  ✓ ${file}`);
  } else {
    console.warn(`  ! ${file} not found`);
  }
});

console.log("\nBuild complete! The 'dist' folder is ready for deployment.");
