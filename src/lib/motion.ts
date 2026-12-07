// One place to respect "reduce motion": GSAP timelines check this instead of the CSS rule.
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
