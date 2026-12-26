import { readFileSync as read, writeFileSync as write, readdirSync as list } from "node:fs";

const [file] = list("/input");
const swapped = read("/input/" + file, "utf8").replace(/([^\n])([^\n])/gu, "$2$1");

write("/output/" + file.slice(0, -3) + ".out", swapped);
