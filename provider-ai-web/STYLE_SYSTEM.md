# Provider.ai styling standard

Provider.ai uses Tailwind CSS v4 for all ordinary interface styling.

Use Tailwind utilities for:

- layout, width, height, spacing and responsive behaviour;
- typography, font size, weight and line height;
- colours, borders, radii and shadows;
- hover, focus, disabled and selected states;
- standard transitions and transforms.

Shared design tokens live in `src/tailwind.css`. Reuse the `brand`, `ink`,
`muted`, `line`, `canvas`, `positive`, `warning` and `danger` tokens instead of
introducing new hard-coded values.

Plain CSS is allowed only when a Tailwind utility would make the behaviour
materially harder to understand. Current approved exceptions are:

- the 24-hour roster time canvas and absolutely positioned shift geometry;
- drag-and-drop landing indicators and collision previews;
- keyframe animations;
- browser-specific scrollbar treatment.

New screens must not add feature stylesheets. Add utilities directly to the
React component or create a reusable Tailwind `@utility` in `src/tailwind.css`.
