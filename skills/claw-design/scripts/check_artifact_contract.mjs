#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const allowedArtifactTypes = new Set([
  "prototype",
  "deck",
  "visual-exploration",
  "marketing-page",
  "animation",
  "handoff-bundle"
]);

const allowedExportTargets = new Set([
  "html",
  "standalone-html",
  "pdf",
  "pptx-editable",
  "pptx-screenshot",
  "canva-package",
  "handoff"
]);

const requiredArrayFields = [
  "source_context",
  "required_states",
  "variants",
  "tweaks",
  "responsive_targets",
  "assets",
  "export_targets",
  "verification_commands",
  "visual_references"
];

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
if (!contractPath) {
  fail("Usage: check_artifact_contract.mjs <artifact-contract.json>");
}

const absoluteContractPath = path.resolve(contractPath);
const contract = readJson(absoluteContractPath);
const errors = [];

if (!allowedArtifactTypes.has(contract.artifact_type)) {
  errors.push(`artifact_type must be one of: ${Array.from(allowedArtifactTypes).join(", ")}`);
}

for (const field of requiredArrayFields) {
  if (!Array.isArray(contract[field])) {
    errors.push(`${field} must be an array`);
  }
}

if (typeof contract.handoff_notes !== "string") {
  errors.push("handoff_notes must be a string");
}

if (Array.isArray(contract.source_context) && contract.source_context.length === 0) {
  errors.push("source_context must list at least one source or assumption");
}

if (Array.isArray(contract.responsive_targets) && contract.responsive_targets.length === 0) {
  errors.push("responsive_targets must list at least one target");
}

if (Array.isArray(contract.export_targets) && contract.export_targets.length === 0) {
  errors.push("export_targets must list at least one target");
}

if (Array.isArray(contract.verification_commands) && contract.verification_commands.length === 0) {
  errors.push("verification_commands must list at least one verification step");
}

if (Array.isArray(contract.export_targets)) {
  for (const target of contract.export_targets) {
    if (!allowedExportTargets.has(target)) {
      errors.push(`unsupported export target: ${target}`);
    }
  }
}

if (Array.isArray(contract.assets)) {
  for (const [index, asset] of contract.assets.entries()) {
    if (typeof asset !== "object" || asset === null) {
      errors.push(`assets[${index}] must be an object`);
      continue;
    }
    if (typeof asset.path !== "string" || asset.path.length === 0) {
      errors.push(`assets[${index}].path must be a non-empty string`);
    }
    if (typeof asset.role !== "string" || asset.role.length === 0) {
      errors.push(`assets[${index}].role must be a non-empty string`);
    }
  }
}

if (errors.length) {
  fail(`Artifact contract failed validation: ${absoluteContractPath}`, errors);
}

console.log(`PASS: Artifact contract is valid: ${absoluteContractPath}`);
