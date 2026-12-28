const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");
process.exit(1);

if (!html.includes("Hello from my")) {
  console.error("TEST FAILED: heading text is missing");
  
}
console.log("TEST PASSED");