const fs = require("fs");
const path = require("path");

function readFileSyncLog(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    console.log(content);
    return content;
  } catch (err) {
    console.error("Error reading file:", err.message);
  }
}

const notesPath = path.join(__dirname, "notes.txt");
if (!fs.existsSync(notesPath)) {
  fs.writeFileSync(notesPath, "This is a note.");
}

readFileSyncLog(notesPath);

module.exports = readFileSyncLog;
