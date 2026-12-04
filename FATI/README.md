# Baby Fati — A Little World for Mohandissa

## Project structure

- `index.html` — semantic page structure and the three experiences
- `style.css` — complete responsive visual system and animations
- `script.js` — editable letter data, navigation, and envelope interaction
- `README.md` — research and quality assurance notes

No framework or build step is required. Open `index.html` directly in a modern browser.

## Research report

The implementation was informed by these public references:

1. [Awwwards — Typography](https://www.awwwards.com/websites/typography/) — editorial hierarchy and expressive type; adapted as a careful balance of display and readable copy.
2. [Awwwards — Cards](https://www.awwwards.com/websites/cards/) — layered card composition and restrained depth; adapted into the paper-like letter and envelope.
3. [Dribbble — Envelope](https://dribbble.com/search/envelope) — envelope proportions and stationery details; used for silhouette and tactile hierarchy, not copied.
4. [CodePen — Search: Envelope](https://codepen.io/search/pens?q=animated%20envelope) — interaction patterns for flap and letter motion; the final timing and 3D behavior are original CSS/JavaScript.
5. [MDN — CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using) — performant keyframes, fill modes, and timing.
6. [MDN — Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) — fluid sizing, media queries, and small-screen layout strategy.
7. [MDN — Web accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility) — semantic controls, keyboard behavior, visible focus, and reduced-motion support.
8. [Al Diwan — Imru' al-Qays](https://www.aldiwan.net/cat-poet-imru-alqays) — public source for the attributed classical poet corpus.
9. [W3C — Writing in Arabic](https://www.w3.org/International/articles/arabic-type/) — Arabic typography and RTL considerations.
10. [Arabic Wikisource — Mu'allaqa of Imru' al-Qays](https://ar.wikisource.org/wiki/%D9%85%D8%B9%D9%84%D9%82%D8%A9_%D8%A7%D9%85%D8%B1%D8%A6_%D8%A7%D9%84%D9%82%D9%8A%D8%B3) — verified classical edition used for the presented poet source.

The manuscript contains the exact eight-line excerpt provided for Imru' al-Qays's Mu'allaqa. The English text is an opening-couplet literary rendering, clearly separated from the original Arabic. Subtle algebra, calculus, trigonometry, geometry, scientific notation, coordinate, and engineering details are layered into the existing pink and letter backgrounds without increasing text prominence.

## Quality assurance checklist

- Semantic HTML is used for the header, navigation, main regions, article, footer, and controls.
- The envelope, letter, and poetry experiences are separate sections.
- Navigation is available by mouse, touch, and keyboard.
- `Escape` returns to the envelope.
- The opening sequence uses a CSS flap motion, emergent letter, and timed section transition.
- The manuscript uses `dir="rtl"` and Arabic-appropriate Naskh typography.
- Layout uses fluid sizing and breakpoints for desktop, tablet, portrait phone, and landscape phone.
- Horizontal overflow is suppressed by the fixed-width-safe CSS layout.
- Reduced-motion preferences disable continuous and reveal motion.
- External assets are limited to Google Fonts and are optional; the visual identity otherwise uses CSS and inline SVG.
- No React, TypeScript, framework, or build system is used.

Before publishing, test the page through a local server or by opening `index.html`, and verify the envelope once in Chromium and one mobile viewport.
