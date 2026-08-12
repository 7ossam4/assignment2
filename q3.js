const path = require("path");

function buildPath(obj) {
  const result = path.format(obj);
  console.log(result);
  return result;
}

buildPath({ dir: "/folder", name: "app", ext: ".js" });

module.exports = buildPath;
