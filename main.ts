const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir)[0];
const id = name.slice(0, -3);
const text = fs.readFileSync(inputDir + "/" + name, "utf8");
const lines = text.endsWith("\n") ? text.slice(0, -1).split("\n") : (text.length ? text.split("\n") : []);
const lastIndex = new Map();
for (let index = 0; index < lines.length; index++) lastIndex.set(lines[index], index);
const kept = [];
for (let index = 0; index < lines.length; index++) {
  if (lastIndex.get(lines[index]) === index) kept.push(lines[index]);
}
fs.writeFileSync(outputDir + "/" + id + ".out", kept.join("\n") + (lines.length ? "\n" : ""));
