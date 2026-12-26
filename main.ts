import * as fs from "fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const data = text.split("\n").map(line => [...line].reverse().join("")).join("\n");
fs.writeFileSync("/output/" + file.replace(/in$/, "out"), data + (text && !text.endsWith("\n") ? "\n" : ""));
