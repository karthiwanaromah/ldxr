# LDXR motion

Reference: https://www.fourstripes.com.au/ (studied December 31, 2026).
The reference uses independent section triggers, GSAP, ScrollTrigger, Lenis,
Draggable, SplitText and Swiper. LDXR keeps its own content and local artwork.
No reference media, analytics, or site scripts are included in the application.

## Observed timings and LDXR implementation

| Interaction | Reference measurement | Implementation |
| --- | --- | --- |
| Menu opening | Page moves left by drawer width in 800ms; shade 500ms | `components/Menu.jsx`; native modal, responsive drawer, rounded page frame |
| Menu links | 850ms, 45ms stagger; bottom items 620ms, 35ms stagger after 180ms | Drawer timeline, with keyboard focus isolation and scroll lock |
| Menu closing | Page 600ms; shade 350ms; links 300ms | Same timeline owner; Escape, backdrop, close and navigation supported |
| Menu icon | Bars rotate in 350ms after 50ms | SVG paths, no text arrow substitutes |
| Energy easing | Cubic curve .625, .05, 0, 1 | Shared `ldxr-energy` CustomEase |
| Headline colour wave | Muted 20% alpha to accent 120ms, then base 280ms; scroll top 95% to centre 60%, scrub .1 | SplitText words/chars, responsive splitting and cleanup |
| Media parallax | Desktop 4%, mobile 3%; scrub .6, top/bottom crossing | Local masked artwork, matching overscan |
| Gallery | 1000ms spatial easing .25, .1, 0, 1; drag resistance .05, inertia and snap | Stable circular cards, draggable proxy, dots, SVG controls and arrow keys |
| Industry slider | 650ms transitions, 15px gaps | Native touch/trackpad rail with GSAP-controlled buttons |
| Studio stack | Draggable, inertia, edge resistance .8; return after 3 seconds over 1 second | Local artwork returns to its authored arrangement |
| Footer entrance | Inner content -15% to 0%, scrub | Desktop only; clamped scroll boundaries |
| Footer letters | Radius 160px; scale up to .15; rotation 14 degrees; 600/800ms response | Pointer-responsive individual LDXR letters |
| Button hover | 150ms scale/colour, icon spring 375ms | CSS transitions with reduced-motion overrides |
| Pointer hints | Follow 400ms; marquee text length / 5 seconds (minimum 1.8s), hide 400ms | Gallery/studio hints and hero pointer coordinates; fine pointers only |
| Expertise | Source default cycle 4500ms, transition 850ms, hover intent 60ms; cycling disabled below 768px | Same timing, progress and hover selection; native details on mobile |

## Authored adaptations

- Expertise uses the source's default 4500ms cycle. The page's potential markup
  override was not verified. Progress pauses outside the viewport, on
  hover/focus, when the tab is hidden, while the menu is open, and on request.
- Supporting content reveals use a compact 30px/800ms entrance. The reference
  has a roughly 500–800ms transition vocabulary; these particular targets are
  adapted to LDXR's content.
- The hero uses original still artwork with a subtle 12-second light wash,
  controlled by Play/Pause, in place of the reference's video.
- Circular gallery geometry is adapted to LDXR's four studies and card sizes.

## Runtime and fallbacks

`scripts/copy-motion-vendors.mjs` self-hosts the installed libraries and their
licenses. `MotionScripts` loads one ordered runtime; `lib/motion/runtime.js`
registers plugins once. Authored modules do not import a second GSAP copy.
`MotionRoot` owns page triggers and cleanup; gallery and menu own their controls.

Reduced motion disables text splitting, scroll reveals, parallax, smooth page
scrolling, automatic panel cycling, footer magnets, and the light wash. Menu
and slider controls respond immediately. Native details, links and a scrollable
gallery remain usable when animation libraries fail to load.

## Verification

- Production static build passes (`npm run build`).
- Native browser: menu entrance, Work navigation, Escape, mobile close control,
  gallery buttons and gallery drag checked; desktop preview restored afterward.
- 390×844 telemetry: no horizontal overflow, small-text or small-tap-target flags.
- Reduced-motion telemetry: zero animation timelines and zero scrubbed effects;
  three nonanimated header colour observers remain registered.
- Live-browser console identified an extension-injected `cz-shortcut-listen`
  body attribute as a hydration warning. The application does not suppress that
  warning or change the user's extension settings.

Broad automated reference recording was rejected by automatic approval review
because it could click external forms. Reference evidence instead came from
read-only timing/source inspection and targeted menu interactions.
