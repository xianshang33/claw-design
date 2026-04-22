# Tweaks and Feedback

## Feedback Sources

User feedback may arrive as:
- written comments
- inline text edits
- screenshot annotations
- dragged or selected elements
- DOM/component metadata
- visual mismatch reports

Translate feedback into the smallest source edit that satisfies the user's intent.

## Mentioned Element Mapping

When metadata is available, use it in this order:
1. screen or slide label
2. component chain
3. DOM ancestry
4. runtime handle
5. screenshot coordinates or visual description

If the mapping is ambiguous, inspect the artifact or ask one focused question. Guessing is worse than a quick probe.

## Tweaks

Use Tweaks when the user asks for versions, variations, style exploration, or repeated small adjustments.

Good tweak controls:
- color palette
- type scale
- density
- layout variant
- copy tone
- interaction mode
- feature flag

Keep the panel small and hidden when inactive. The design should look final without controls visible.

## Persistence

Use a valid JSON defaults block or external JSON file:

```js
const TWEAK_DEFAULTS = {
  "variant": "balanced",
  "density": "comfortable",
  "accent": "#4767ff"
};
```

Persist changes with localStorage or project files when the environment supports it. Do not assume a host application will rewrite files for you.

## Version Strategy

Prefer one artifact with variant/tweak controls for related alternatives. Use separate files only for materially different directions or major revisions.
