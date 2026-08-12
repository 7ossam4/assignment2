const fs = require("fs");
const path = require("path");

function checkExists(targetPath) {
  const result = fs.existsSync(targetPath);
  console.log(result);
  return result;
}

checkExists(path.join(__dirname, "notes.txt"));

module.exports = checkExists;
