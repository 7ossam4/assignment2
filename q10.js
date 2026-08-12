const fs = require("fs");
const path = require("path");

function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting file:", err.message);
      return;
    }
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}

const demoPath = path.join(__dirname, "temp-demo.txt");
fs.writeFileSync(demoPath, "temp content");
deleteFileAsync(demoPath);

module.exports = deleteFileAsync;
