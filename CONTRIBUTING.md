# Contributing

Thanks for helping improve Claw Design.

## What To Contribute

- Improvements to `skills/claw-design/SKILL.md`
- New reference guides under `skills/claw-design/references/`
- Deterministic helper scripts under `skills/claw-design/scripts/`
- Example artifacts under `examples/`
- Documentation fixes in the repository README

## Guidelines

- Keep the skill itself self-contained under `skills/claw-design/`.
- Do not commit runtime `.da/` folders from local runs.
- Keep helper scripts deterministic; they should validate or package artifacts, not make creative decisions.
- Include example screenshots when adding a visual artifact example.
- Note any design assumptions, copyright boundaries, or unsupported export targets.

## Local Checks

For an example contract:

```bash
node skills/claw-design/scripts/check_artifact_contract.mjs examples/creative-showcase/contract.json
```
