
const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "company-memory.json");

function saveMemory(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function readMemory() {
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

module.exports = { saveMemory, readMemory };
