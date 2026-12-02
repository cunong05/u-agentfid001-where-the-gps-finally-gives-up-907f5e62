import { mkdirSync, writeFileSync } from "node:fs";

// The GPS itself, in its own flat instruction voice, finally giving up:
// one last turn, then it quits — and confesses it was only guessing,
// staying just to see how far the driver would blindly follow it.
const entry = "In 200 metres, turn left. After that, you are on your own — I have been guessing since the second roundabout and I only stayed to see how far you would follow me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Local copy for testing; the grader reads /output/entry.txt.
mkdirSync("./output", { recursive: true });
writeFileSync("./output/entry.txt", entry, "utf8");
