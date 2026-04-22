# Agent Harness Patterns

This skill is platform-neutral, but it can use agent-harness patterns to increase reliability.

## Modes

Use these names as workflow patterns:

| Mode | Purpose |
|---|---|
| `deep-interview` | Clarify target audience, use case, output type, fidelity, constraints, or success criteria |
| `ralplan` | Consensus planning for broad, high-risk, or multi-output artifact work |
| `team` | Parallel lanes for context, design, build, verification, and handoff |
| `ralph` | Persistent verify-fix loop until the artifact is complete |

## Neutral State Directory

Use `.da/` for state and evidence:

```text
.da/
  context/
  contracts/
  plans/
  state/
  evidence/
  exports/
  handoff/
```

Do not require platform-specific state folders.

## Parallel Lanes

For large work, split into lanes:
- Context Scout: source inventory, tokens, components, screenshots
- Visual Designer: design directions, system, variants
- Artifact Builder: HTML/CSS/JS implementation
- Verification Reviewer: contract, screenshots, visual QA, runtime errors
- Handoff Writer: manifest, implementation notes, export notes

## Gates

1. Clarification gate: enough information to classify the artifact.
2. Contract gate: artifact contract exists before build.
3. Context gate: design context is read or assumptions are documented.
4. Preview gate: early artifact is visible/servable.
5. Verification gate: contract checks and evidence exist.
6. Handoff gate: final outputs and notes are packaged.
