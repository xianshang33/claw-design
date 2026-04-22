#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

function fail(message, details = []) {
  console.error(`FAIL: ${message}`);
  for (const detail of details) console.error(`- ${detail}`);
  process.exit(1);
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    fail(`Unable to read valid JSON at ${filePath}`, [error.message]);
  }
}

const contractPath = process.argv[2];
const outputPath = process.argv[3];
const artifactPath = process.argv[4] || "";

if (!contractPath || !outputPath) {
  fail("Usage: create_handoff_manifest.mjs <artifact-contract.json> <handoff-manifest.json> [artifact-path]");
}

const absoluteContractPath = path.resolve(contractPath);
const absoluteOutputPath = path.resolve(outputPath);
const contract = readJson(absoluteContractPath);

const manifest = {
  artifact_path: artifactPath,
  contract_path: path.relative(process.cwd(), absoluteContractPath),
  source_context: contract.source_context || [],
  assets: contract.assets || [],
  states: contract.required_states || [],
  variants: contract.variants || [],
  responsive_targets: contract.responsive_targets || [],
  exports: contract.export_targets || [],
  verification_evidence: [],
  design_intent: contract.handoff_notes || "",
  constraints: [],
  open_questions: []
};

fs.mkdirSync(path.dirname(absoluteOutputPath), { recursive: true });
fs.writeFileSync(absoluteOutputPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`WROTE: ${absoluteOutputPath}`);
