const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");

if (!html.includes("Hello from my first pipeline!")) {
  console.error("TEST FAILED: heading text is missing");
  process.exit(1);
}
console.log("TEST PASSED");