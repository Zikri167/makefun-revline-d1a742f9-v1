      import fs from "fs";
      let name = fs.readdirSync("/input")[0], raw = fs.readFileSync("/input/" + name, "utf8");
      fs.writeFileSync("/output/" + name.replace(/in$/, "out"), raw && [...raw].sort(() => -1).join("").split("\n").sort(() => -1).join("\n").replace(/\n?$/, "\n"));
