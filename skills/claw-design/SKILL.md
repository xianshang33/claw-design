---
name: claw-design
description: Invoke with /claw-design for a platform-neutral Claude Design-style artifact workflow: HTML prototypes, visual explorations, decks, animation-style presentations, tweakable variants, export packages, and implementation handoff bundles. Automatically performs intake, artifact contract, build, verification/fix loop, exports, and handoff. Use when the task asks for a design artifact lifecycle from briefs/screenshots/docs/code/design systems. Do not use for ordinary UI bug fixes, isolated CSS tweaks, single image generation, routine PPTX edits, or implementation tickets without artifact exploration/handoff intent.
---

# Claw Design

Use `/claw-design <request>` to run a complete design artifact lifecycle based on the `claude_design_system_prompt.md` flow, adapted into platform-neutral skill form. The artifact is usually HTML, but the delivery can be a prototype, visual exploration, deck, animation-style page, export bundle, or implementation handoff.

Use the Agent Harness workflow by default for every nontrivial design artifact. The harness is an internal execution discipline, not a user-facing mode.

## Default Harness Behavior

Always apply the lightweight harness for nontrivial artifacts:
- clarify ambiguous requirements only when missing information blocks a responsible design decision
- create or update the artifact contract before meaningful building
- write a concise plan tied to the contract
- build the artifact in focused steps
- preview early when a useful frame exists
- verify against the contract, not just file existence
- fix and re-verify until the contract passes or a blocker is recorded
- package exports, evidence, and handoff material before summarizing

Escalate to the full harness for large, multi-output, persistent, or high-risk work:
- split work into independent lanes with clear ownership
- track checkpoints, assumptions, blockers, and open questions
- use parallel execution when supported and beneficial
- preserve significant revisions before large changes
- keep verification evidence current across lanes and revisions

Do not ask the user to choose harness modes. Do not expose internal harness labels unless the user is editing this skill or asking about its internals.

## Router

Route the request before building:

| User intent | Route |
|---|---|
| Any nontrivial design artifact | Read [08-agent-harness.md](references/08-agent-harness.md) briefly for default execution discipline |
| Static visual options, color/type/layout studies | Read [03-artifact-types.md](references/03-artifact-types.md), use design-canvas route |
| Interactive app flow, clickable UI, many states or variants | Read [03-artifact-types.md](references/03-artifact-types.md) and [06-tweaks-and-feedback.md](references/06-tweaks-and-feedback.md) |
| Slide deck, pitch deck, presentation, fixed-size content | Read [03-artifact-types.md](references/03-artifact-types.md) and [05-build-rules.md](references/05-build-rules.md) |
| Motion explainer, animation-style HTML, video-like artifact | Read [03-artifact-types.md](references/03-artifact-types.md) and [05-build-rules.md](references/05-build-rules.md) |
| Existing product/repo/design-system fidelity | Read [04-context-intake.md](references/04-context-intake.md) before design work |
| User feedback, inline edit, dragged element, screenshot mismatch | Read [06-tweaks-and-feedback.md](references/06-tweaks-and-feedback.md) |
| Export, QA, or implementation handoff | Read [07-verification-and-export.md](references/07-verification-and-export.md) |
| Large, multi-lane, persistent, or high-risk work | Read [08-agent-harness.md](references/08-agent-harness.md) fully and apply lane splitting, checkpoints, and verify-fix tracking |

For the full Claude Design prompt mapping and what is included/excluded, read [02-claude-design-flow-map.md](references/02-claude-design-flow-map.md).

## Positive and Negative Triggers

Use this skill for:
- "Create a clickable prototype from these screenshots and make it tweakable."
- "Design three directions for our pricing page using our design tokens."
- "Turn this PRD into an on-brand HTML deck with export and handoff notes."
- "Build a visual landing page artifact with verification screenshots."
- "Package this UI exploration so engineering can implement it."

Do not use this skill for:
- "Fix this CSS bug in Button.tsx."
- "Change this component's padding from 8px to 12px."
- "Make this component pass tests."
- "Generate a single hero image."
- "Edit this existing PPTX."

If the request is ambiguous, ask the smallest question needed to classify the artifact. Use a deeper intake only when the target audience, use case, output type, or success criteria remain unclear after local context inspection.

## Required Flow

1. **Harness Setup**: Apply the lightweight harness for every nontrivial artifact. Escalate to the full harness only when scope, ambiguity, risk, or output count warrants it.
2. **Intake**: Identify output type, fidelity, option count, constraints, brand/design-system/UI-kit/code context, and available source materials. See [01-io-contract.md](references/01-io-contract.md) and [04-context-intake.md](references/04-context-intake.md).
3. **Contract**: Create or update `.da/contracts/artifact-contract.json` before nontrivial building. Use [assets/starters/contracts/artifact-contract.template.json](assets/starters/contracts/artifact-contract.template.json) as the shape.
4. **Plan**: Write a concise plan in `.da/plans/` for meaningful artifacts. Keep it tied to the contract.
5. **Build**: Create HTML-centered outputs with descriptive filenames, local assets, versioned revisions, and route-specific build rules.
6. **Preview Early**: Show a working artifact as soon as a useful frame exists. Continue iterating from feedback.
7. **Tweaks**: For design variants or revision requests, prefer a small tweak surface or variant switch inside the primary artifact. See [06-tweaks-and-feedback.md](references/06-tweaks-and-feedback.md).
8. **Verify**: Check load/runtime errors, responsive screenshots, visual fidelity, contract completion, and export targets. See [07-verification-and-export.md](references/07-verification-and-export.md).
9. **Package**: Put final exports under `.da/exports/` and handoff material under `.da/handoff/`.
10. **Summarize Briefly**: Report only changed/created artifact paths, verification evidence, caveats, and next steps.

## Working Directory Contract

Use `.da/` in the consuming project when state is needed:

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

This directory is platform-neutral. Do not create platform-specific state directories or instruction files as part of this skill.

## Built-In Resource Policy

- Use the scripts only for deterministic contract or handoff checks. They must not make creative decisions.
- Use starter assets only as neutral structure. Do not treat them as a visual style.
- Keep all referenced assets local to the current project before delivery.
- Respect copyright and proprietary UI boundaries. Do not recreate distinctive branded UI unless the user has the right to use it; create an original design that satisfies the underlying goal.
