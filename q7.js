const path = require("path");

function joinSegments(...segments) {
  const result = path.join(...segments);
  console.log(result);
  return result;
}

joinSegments("src", "components", "App.js");

module.exports = joinSegments;
