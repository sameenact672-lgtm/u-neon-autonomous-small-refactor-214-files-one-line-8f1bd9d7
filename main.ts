import { mkdirSync, writeFileSync } from "node:fs";

const refactorLine = "I renamed one variable, and 214 files filed a change-of-address form.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", refactorLine + "\n", "utf8");
console.log(refactorLine);
