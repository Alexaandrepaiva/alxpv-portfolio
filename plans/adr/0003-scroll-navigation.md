# ADR 0003: Continuous portfolio navigation

## Status
Accepted

## Context
Readers should be able to move through the portfolio by scrolling and still share individual sections.

## Decision
Render the five sections at the root. Use native fragment links, a sticky header and temporary redirects for the four previous URLs. Measure the header to keep targets visible. Drive the camera and section dividers from scroll position, with static content for reduced motion.

## Consequences
- Native scrolling, history and direct links work without a scroll library.
- The initial page includes every section. The portrait loads lazily and the canvas stops rendering offscreen.

## Alternatives considered
Separate routes with page transitions would interrupt continuous reading. A scroll library adds overhead for effects that native browser APIs support.

## Follow-ups
- Review the preview on touch devices before merging.
