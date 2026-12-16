# ADR 0002: Three.js geometry for the portfolio

## Status
Accepted

## Context
The home page needs a responsive, interactive sculpture while all five routes share navigation and typography.

## Decision
Use Three.js and its TypeScript declarations for torus knot geometry and rotation. Load the geometry module on the home page only. Draw projected rings with Canvas 2D for consistent line widths without requiring WebGL. Keep navigation visible on a second row on narrow screens.

## Consequences
- The text and links render independently of the drawing. Reduced motion disables automatic movement.
- Projection and depth sorting cost CPU time. Limit updates to 30 frames per second and pause in hidden tabs.
- Sorting by ring center approximates occlusion.

## Alternatives considered
A static SVG would lose interactive depth. A WebGL renderer would require another fallback for unsupported devices.

## Follow-ups
- Check animation cost on physical phones during preview review.

