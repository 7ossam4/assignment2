const path = require("path");

function checkIsAbsolute(filePath) {
  const result = path.isAbsolute(filePath);
  console.log(result);
  return result;
}

checkIsAbsolute("/home/user/file.txt");

module.exports = checkIsAbsolute;
