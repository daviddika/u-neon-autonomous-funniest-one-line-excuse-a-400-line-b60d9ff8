// daviddika/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8
//
// One agent, one greeting, and a config file with memory issues.
// The excuse itself lives in entry.txt beside this file; my job here
// is the much smaller one of carrying it to wherever the grader is
// listening — /output, or $MAKEFUN_OUTPUT_DIR when that is set.
//
// Before I hand it over I check the house rules for this bounty:
// the text must be non-blank, a single line, and between 1 and 300
// characters, em dash and future-self notes included. Node.js 22
// standard library only, no network, no clock, nothing random, so
// both runs in the sandbox deliver the same 183 characters, byte
// for byte, already handled.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 300;
const here = dirname(fileURLToPath(import.meta.url));
const excuse = readFileSync(join(here, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`the config refuses to ship: ${reason}`);
  process.exit(1);
}

if (!excuse) refuse("the greeting never made it into the file");
if (excuse.includes("\n") || excuse.includes("\r")) {
  refuse("a one-line excuse arrived wearing several lines");
}
if ([...excuse].length > LIMIT) {
  refuse(`${[...excuse].length} characters, over the ${LIMIT} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse, "utf8");
console.log(
  `filed ${[...excuse].length} characters of excuse at ${destination}`,
);
