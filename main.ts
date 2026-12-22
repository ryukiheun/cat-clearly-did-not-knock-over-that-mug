// The Cat Clearly Did Not Knock Over That Mug
// Copies the finished picture to /output/entry.png for the make.fun judge.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "picture.png");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(source, destination);
console.log(`Wrote ${destination}: one innocent cat, one fallen mug, no further questions.`);
