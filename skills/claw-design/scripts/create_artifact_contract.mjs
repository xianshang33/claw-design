#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const defaults = {
  artifact_type: "prototype",
  source_context: [],
  required_states: [],
  variants: [],
  tweaks: [],
  responsive_targets: [],
  assets: [],
  export_targets: ["html"],
  verification_commands: [],
  visual_references: [],
  handoff_notes: ""
};

function usage() {
  console.error("Usage: create_artifact_contract.mjs <output.json> [seed.json]");
  process.exit(1);
}

function readSeed(seedPath) {
  if (!seedPath) return {};
  try {
    return JSON.parse(fs.readFileSync(seedPath, "utf8"));
  } catch (error) {
    console.error(`FAIL: Unable to read seed JSON at ${seedPath}`);
    console.error(error.message);
    process.exit(1);
  }
}

const outputPath = process.argv[2];
const seedPath = process.argv[3];
if (!outputPath) usage();

const contract = Object.assign({}, defaults, readSeed(seedPath));
const absoluteOutputPath = path.resolve(outputPath);
fs.mkdirSync(path.dirname(absoluteOutputPath), { recursive: true });
fs.writeFileSync(absoluteOutputPath, `${JSON.stringify(contract, null, 2)}\n`);
console.log(`WROTE: ${absoluteOutputPath}`);
