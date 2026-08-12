const path = require("path");

function parsePath(filePath) {
  const parsed = path.parse(filePath);
  const result = { Name: parsed.name, Ext: parsed.ext };
  console.log(result);
  return result;
}

parsePath("/home/app/main.js");

module.exports = parsePath;
