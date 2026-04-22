# Verification and Export

Verification proves the artifact contract, not just that files exist.

## Verification Checklist

Run the checks that apply:
- artifact opens or serves successfully
- runtime/console errors are read and fixed
- required states exist
- required variants/tweaks work
- responsive targets are checked
- screenshots are captured for important viewports
- visual references are compared when provided
- export targets are generated or explicitly marked unsupported
- assets referenced by the artifact are local and present
- handoff manifest includes evidence and open questions

## Evidence

Store evidence under `.da/evidence/`:

```text
.da/evidence/
  screenshots/
  console-log.txt
  visual-verdict.json
  contract-check.txt
```

## Export Targets

Supported target concepts:
- HTML artifact
- standalone HTML bundle
- PDF
- PPTX editable
- PPTX screenshot-based
- Canva-compatible package
- handoff bundle

If the environment lacks a direct exporter, record the fallback in `.da/handoff/implementation-notes.md`.

## Handoff Manifest

Create `.da/handoff/handoff-manifest.json` for implementation handoff:
- artifact path
- source context
- asset inventory
- states and variants
- responsive targets
- verification evidence
- export outputs
- design intent
- constraints and non-goals
- open questions

## Completion

Final response should be short:
- artifact paths
- verification evidence
- caveats
- next steps
