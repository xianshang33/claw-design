# Artifact Types

Select one primary artifact type before building. If multiple are requested, create a contract listing each output and its dependencies.

## Design Canvas

Use for static visual exploration: typography, color, layout, single component or screen options.

Required:
- one HTML document
- labeled options
- 2 or more variations when exploring
- local assets
- concise notes only when needed

## Hi-Fi Prototype

Use for interactions, flows, or many states.

Required:
- working interactions, not static screenshots
- required states from the contract
- tweak or variant controls when comparing directions
- stable screen labels for feedback mapping
- responsive targets from the contract

## Deck / Presentation

Use for decks, pitches, reports, or fixed-size presentations.

Required:
- fixed-size canvas, usually 16:9
- viewport scaling and controls outside the scaled canvas
- 1-indexed slide labels
- speaker notes only when explicitly requested
- playback/current slide persistence

## Animation-Style HTML

Use for motion explainers or video-like artifacts.

Required:
- timeline or scene model
- persistent current time/playback position
- clear start/end states
- reduced-motion consideration when appropriate

## Device / Window Frame

Use when the artifact must look like a phone, desktop app, browser, or OS window.

Required:
- frame used structurally, not as decoration
- inner content responsive within the frame
- no fake platform chrome if it distracts from the design goal

## Handoff Bundle

Use when the design output must be implemented by engineers or another agent.

Required:
- final artifact path
- asset inventory
- state/variant list
- design intent
- implementation notes
- verification evidence
- open questions and non-goals
