# Build Rules

## Files

- Use descriptive filenames: `Pricing Prototype.html`, `Investor Deck.html`, `Onboarding Flow.html`.
- Preserve significant revisions by copying/versioning before large changes.
- Avoid single files over 1000 lines when practical; split helpers/components.
- Keep assets local to the project.

## HTML-Centered Output

HTML is the primary artifact medium. Use CSS and JavaScript intentionally:
- stable dimensions for fixed-format content
- responsive constraints for prototypes
- localStorage for deck/video position or chosen tweak values
- no accidental layout shift from hover labels or controls

## Screen and Slide Labels

Add stable labels to high-level screens/slides:

```html
<section data-screen-label="01 Title">...</section>
```

Slide references are human 1-indexed. "Slide 5" means the fifth slide, not array index 5.

## Inline React / JSX

When using inline React/Babel artifacts:
- pin dependency versions when using CDN scripts
- avoid `type="module"` unless the environment supports it
- do not use generic global names such as `styles` for shared objects
- if multiple script files need shared components, explicitly expose them on `window`

If the project already has a bundler/framework, follow the project conventions instead.

## Fixed-Size Content

Decks, presentations, and video-like artifacts must scale to fit any viewport:
- fixed-size canvas, commonly 1920x1080
- full-viewport stage that letterboxes or centers the canvas
- controls outside the scaled element
- print/export selectors documented in the contract

## Content Quality

- Do not add filler content.
- Ask before inventing new sections or claims.
- Use placeholders when real assets are unavailable.
- Establish a visual system up front.
- Avoid generic AI-design tropes.
- Keep type and hit targets appropriate to the medium.
