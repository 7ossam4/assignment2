const fs = require("fs");
const path = require("path");

function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.error("Error writing file:", err.message);
      return;
    }
    console.log(`Content written successfully to ${path.basename(filePath)}`);
  });
}

writeFileAsync(path.join(__dirname, "async.txt"), "Async save");

module.exports = writeFileAsync;
