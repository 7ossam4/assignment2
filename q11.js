const fs = require("fs");
const path = require("path");

function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Success");
    return "Success";
  } catch (err) {
    console.error("Error creating folder:", err.message);
  }
}

createFolderSync(path.join(__dirname, "demo-folder"));

module.exports = createFolderSync;
