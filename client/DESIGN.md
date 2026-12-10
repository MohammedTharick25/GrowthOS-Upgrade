# GrowthOS design system ("Ember")
- Idea: the product's streak flame drives the identity. Ember gradient = momentum (streak, XP, primary actions). Mint = done. Six identity colours = quiet accents.
- Tokens: `src/styles/tokens.css` (light + dark). Hero panels use the fixed dark `--stage` in both themes.
- Type: Archivo (wide, heavy) for numbers and headlines, Figtree for text.
- Components: `src/components/ui` (Icon, Flame, Logo, Ring, CountUp). Styles: `src/styles/base.css`, `features/landing/landing.css`.
- Motion: flame flicker, ring and XP fills, check pop, landing demo that ticks off priorities. All respect prefers-reduced-motion.
