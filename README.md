# Innofiesta 2026 — Coraline Stop-Motion × Sustainability Diorama

An interactive WebGL 3D diorama experience built for **Innofiesta 2026**, blending physical stop-motion craft aesthetics (Coraline-inspired soundstage, tactile cardboard, corner rivets, dashed stitch borders, and overhead filament lighting) with ecological sustainability innovation (HITAM Botanical Moss, bio-circuits, and circular hardware).

---

## 🎨 Color Tokens ("Coraline Stop-Motion × Sustainability")

Configured in `src/index.css` and `tailwind.config.js`:

| Token Name | Hex Code | Purpose |
|---|---|---|
| **Soundstage Void** | `#0D0E11` | Deep stage background / shadow cutouts |
| **Charcoal Slate Canvas** | `#121316` | Pedestal base & secondary stage cards |
| **Weathered Card Surface** | `#27272A` | Tactile craft cards & turntable surfaces |
| **Burnt Terracotta Primary** | `#C2410C` | Main accent, stitch seams, CTA buttons |
| **Glowing Ember / Filament Orange** | `#EA580C` | Illuminated tungsten filament & warm spotlights |
| **Lantern Gold Accent** | `#D97706` | Metallic corner rivets & vintage socket highlights |
| **HITAM Botanical Moss Accent** | `#48A842` | Living moss ring & ecological indicators |
| **Parchment Heading Text** | `#F4F1EA` | Tactile typography & serif headers |
| **Muted Stone Body Text** | `#A1A1AA` | Body copy & technical annotations |

---

## ✂️ Tactile Craft CSS Utilities

1. **`<TactileNoise />` (`src/components/TactileNoise.jsx`)**:
   - Viewport-fixed SVG grain filter using `<feTurbulence type="fractalNoise" baseFrequency="0.85" />` at `opacity-[0.04]` with `pointer-events-none`.
   - Generates authentic stop-motion film grain and cardboard texture across the entire experience.

2. **`.diorama-card` (`src/index.css`)**:
   - `#27272A` weathered card background.
   - Recessed inner dashed stitch border: `border-dashed border-[#C2410C]/40`.
   - Corner rivet accents rendered via multi-radial gradient masks.
   - Hard cutout shadow: `shadow-[5px_5px_0px_#0D0E11]`.

3. **Craft Buttons & Rivets**:
   - `.craft-button`: Tactile button with hard cutout shadow, terracotta base, and ember glow hover.
   - `.craft-button-secondary`: Weathered card button with dashed stitch outline.
   - `.rivet-dot`: Circular metallic rivet element.

---

## 🎭 Stage State Management (`src/context/StageContext.jsx`)

Provides the central state machine for the stop-motion soundstage:

- `isLampOn` *(boolean, defaults to `false`)*: Persisted in `sessionStorage` (`innofiesta_lamp_on`) for instant resume or quick-enter.
- `isCameraSettled` *(boolean, becomes `true` after camera pan down)*: Tracks whether the camera has completed panning from the overhead lightbulb down to the centerpiece diorama.
- `activeSection` *(number, 0 to 4)*: Tracks scroll progress across the diorama waypoints and drives subtle turntable rotation angles.
- **Scroll Lock Hook**: Automatically locks `document.body.style.overflow = 'hidden'` when `isCameraSettled` is `false`, and unlocks smooth vertical scrolling when `isCameraSettled` is `true`.

---

## 🌲 3D Model & Eco-Diorama Architecture

Positioned at `[0, 0, 0]` directly inside the overhead cone lamp's downward spotlight:
- **`EcoDiorama.jsx`**:
  - **Quantized 12 FPS Stop-Motion Clock**: `const steppedTime = Math.floor(clock.getElapsedTime() * 12) / 12;` drives all rotations, foliage sway, gear counter-rotations, and spore ascent strictly when `isLampOn` is `true`.
  - **Tactile Clay/Cardboard Materials**: All geometries use `flatShading: true` and `roughness: 0.88`.
  - **Terraced Clay Island Base**: 3 stacked, irregular low-poly rock and terracotta cylinders (`#1E2024`, `#27272A`, `#7C2D12`) with flagstone trail and moss carpet.
  - **Origami Wind Turbines (x3)**: Weathered copper masts on the left ridge with asymmetrical folded paper blades (`#F4F1EA` & `#C2410C`) rotating in 12 FPS stepped ticks.
  - **Clockwork Hydro Gears**: Interlocking dark iron (`#1E2024`) and rusted bronze (`#D97706`) toothed gears embedded in the right cliffside, counter-rotating in stepped gear ratios.
  - **Solar Dish Flowers & Crooked Lanterns**: Crooked wrought-iron streetlamps casting warm `#D97706` point lights along the pathway, plus mechanical solar dish petals that breathe with the 12 FPS clock.
  - **Atmospheric Spores**: 40 floating ember/spore particles drifting upward in 12 FPS steps inside the light cone.

- **`CameraRig.jsx`**:
  - **Mouse Parallax**: Stereoscopic horizontal (`pointer.x * 0.4`) and vertical (`pointer.y * 0.25`) camera damping.
  - **Scroll Waypoint Interpolation**: Smoothstep lerping across 4 zones:
    - **Waypoint 0 (Hero / 0% scroll)**: Full front view of Twisted Tree & Island (`pos: [0, 2.2, 8.5]`, `target: [0, 0.8, 0]`)
    - **Waypoint 1 (Event Tracks / 35% scroll)**: Dollies right to Clockwork Gears & Wind Turbines (`pos: [3.2, 1.8, 5.5]`, `target: [1.0, 0.6, 0]`)
    - **Waypoint 2 (Schedule & Timeline / 70% scroll)**: Sweeps left toward crooked lanterns & solar terrace (`pos: [-3.0, 1.6, 5.2]`, `target: [-0.8, 0.5, -0.5]`)
    - **Waypoint 3 (Prizes & Footer / 100% scroll)**: High-angle theatrical overview of the island (`pos: [0, 4.5, 9.5]`, `target: [0, 0.5, 0]`).

- **`TreeOfInnovation.jsx`**:
  - **Safe Loader & Error Boundary**: Safely loads `/models/tree.glb` within `ModelErrorBoundary` + `<Suspense>`.
  - **Procedural Sculpt Fallback**: Out-of-the-box fallback featuring a twisted sculpted clay trunk (`#1E2024`) and clustered `IcosahedronGeometry` canopy pods in `#C2410C`, `#EA580C`, and `#48A842`.
  - **HUD Switcher**: Allows live toggling between the GLB model and the procedural clay sculpt.

---

## 🖥️ HTML UI Overlay Layer (`src/components/ui/`)

Fades in smoothly once `isCameraSettled === true`:
- **`Navbar.jsx`**:
  - Floating dark-charcoal plaque (`#1E2024/90`) with `#C2410C` dashed stitch border.
  - "INNOFIESTA '26" branding with "IUCEE EWB HITAM" subtitle.
  - Anchor navigation (`Tracks`, `Schedule`, `Prize Pool`, `FAQs`).
  - Chapter backlink to `https://iucee.hitam.org` ("← Main Chapter").
  - Miniature interactive spring pull-cord toggle for the overhead 3D studio lamp.
  - Quick model toggle (`GLB` ↔ `Clay`).

- **`HeroOverlay.jsx`**:
  - Positioned to frame the center-background 3D diorama tree.
  - Stitched badge: `"HITAM'S FLAGSHIP SUSTAINABILITY & INNOVATION FEST"`.
  - Headline in `#F4F1EA` ("Engineering a Sustainable") with glowing `#EA580C` highlight ("Tomorrow").
  - Mechanical Split-Flap Countdown Timer (`DAYS : HRS : MINS : SECS`) in `.diorama-card` plaques.
  - Primary CTA button in `#C2410C` with physical depress effect (`shadow-[4px_4px_0px_#0D0E11]`).

- **`EventsBento.jsx`**:
  - Pinned cardstock category filter tags with a `#EA580C` `+1` badge on the Flagship track.
  - Asymmetric Bento grid with semi-transparent `#1E2024/85` backdrops keeping the 3D rotating gears and wind turbines visible.
  - Unfolded Technical Blueprint Detail Modal with rules, deliverables, and team size specs.

- **`ScheduleAndFooter.jsx`**:
  - Vertical copper-stitched 48-hour timeline for Day 1 and Day 2.
  - High-contrast Terracotta & Charcoal prize showcase cards ($25,000 pool).
  - Team registration pass form with instant credential stamping.
  - FAQs accordion.
  - Footer with HITAM campus coordinates, student coordinator contacts, and official backlink badge to `https://iucee.hitam.org`.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run Vite dev server
npm run dev

# Build for production
npm run build
```
