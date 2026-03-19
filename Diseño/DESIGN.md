# Design System Strategy: Nature Meets Technology

## 1. Overview & Creative North Star
**The Creative North Star: "The Digital Greenhouse"**

This design system is a synthesis of organic vitality and high-precision engineering. We are moving away from the "grocery store app" template toward a high-end, editorial digital experience that feels like a laboratory for freshness. The goal is to make a head of lettuce feel as technologically advanced as a luxury electric vehicle.

To achieve this, we break the "standard grid" through **intentional asymmetry** and **overlapping glass layers**. We treat negative space not as "empty" but as "breathable atmosphere," using the `surface` and `surface-container` tokens to create a sense of vast, clean environments. High-contrast typography scales—pairing the wide, technical `spaceGrotesk` with the humanist `manrope`—ensure the UI feels both cutting-edge and deeply approachable.

---

## 2. Colors & Atmospheric Depth
Our palette is rooted in the deep obsidian of a high-tech facility, punctuated by the "living light" of neon greens and cyans.

*   **Primary (`#3fff81`) & Secondary (`#00e3fd`):** These are your "Biological Light" sources. Use them for active states, high-priority CTAs, and interactive accents. 
*   **The "No-Line" Rule:** Under no circumstances are 1px solid borders to be used for sectioning. Structural definition must be achieved through background shifts. For example, a `surface-container-low` product grid should sit on a `surface` background. The eye should perceive a change in depth, not a stroke.
*   **Surface Hierarchy & Nesting:** Treat the UI as a series of physical layers. 
    *   *Base:* `surface` (#08100c)
    *   *Sectioning:* `surface-container-low` (#0c1511)
    *   *Interactive Cards:* `surface-container` (#121c17)
    *   *Floating Overlays:* `surface-container-highest` (#1d2822)
*   **The "Glass & Gradient" Rule:** To evoke "extreme freshness," use Glassmorphism for navigation bars and floating action buttons. Apply a backdrop-blur (12px–20px) to `surface-variant` at 60% opacity. 
*   **Signature Textures:** For Hero sections, use a subtle radial gradient transitioning from `primary` (#3fff81) to `primary-container` (#0cf172) at 15% opacity to create a "bio-luminescent" glow behind product photography.

---

## 3. Typography
We utilize a dual-font strategy to balance "High-Tech" with "High-Quality."

*   **Display & Headlines (`spaceGrotesk`):** This is our "Precision" layer. The wide tracking and geometric forms suggest engineering excellence. Use `display-lg` (3.5rem) for hero statements to create an editorial, high-fashion feel.
*   **Body & Titles (`manrope`):** This is our "Organic" layer. Manrope provides the legibility and warmth needed for descriptions and nutritional data. 
*   **Hierarchy as Brand:** Use `label-md` in all-caps with 0.1rem letter spacing for category tags (e.g., "HYDROPONIC," "ORGANIC") using the `secondary` (#00e3fd) color. This mimics the look of a digital readout or laboratory label.

---

## 4. Elevation & Depth
Depth in this system is atmospheric, not structural. We mimic light passing through glass and leaves.

*   **The Layering Principle:** Avoid shadows for static cards. Instead, use "Nesting." A `surface-container-lowest` card placed inside a `surface-container-low` section creates a natural "recessed" look that feels more modern than a drop shadow.
*   **Ambient Shadows:** For floating elements (Modals, Hovered Cards), use a diffused glow. 
    *   *Shadow Color:* `primary` at 8% opacity.
    *   *Blur:* 40px. 
    *   *Spread:* -10px. This creates a "hovering" effect rather than a "pasted" look.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at 15% opacity. It should feel like a faint reflection on a glass edge, not a container wall.
*   **Glassmorphism:** All overlays must use `backdrop-filter: blur(16px)`. Use a 1px "Ghost Border" on the top and left edges only to simulate a light source hitting the edge of the glass.

---

## 5. Components

### Buttons
*   **Primary:** Solid `primary` (#3fff81) with `on-primary` (#005d27) text. Use `rounded-md` (0.375rem). The hover state should transition to `primary-fixed` with a subtle `secondary` outer glow.
*   **Secondary (Glass):** `surface-variant` at 40% opacity with a blur. Use `primary` for the text.

### Cards & Lists
*   **The "No-Divider" Rule:** Forbid the use of horizontal lines. To separate items in a shopping list, use a vertical spacing of `spacing-4` (1.4rem) and a subtle background shift to `surface-container-highest` on hover.
*   **Product Cards:** Asymmetric layouts. Place the product image (e.g., a high-res avocado) breaking the "container" bounds, overlapping the `display-sm` price tag.

### Input Fields
*   **Text Inputs:** No bottom line or full border. Use a solid `surface-container-high` background with a `rounded-sm` corner. On focus, the background stays the same, but a 1px `primary` "Ghost Border" appears at 40% opacity.

### Featured Component: "The Freshness Meter"
A custom linear gauge using a gradient from `secondary` (cyan) to `primary` (neon green) to indicate the harvest-to-delivery time. This reinforces the "Technology meets Nature" narrative.

---

## 6. Do's and Don'ts

### Do
*   **DO** use extreme scale. Pair a `display-lg` headline with a `body-sm` description to create a sophisticated, editorial contrast.
*   **DO** use high-quality, "hyper-real" macro photography of fruits and vegetables. The water droplets should be visible.
*   **DO** allow elements to overlap. A lime slice should partially cover a text block to create depth.

### Don't
*   **DON'T** use 100% black. Always use the `surface` token (#08100c) to maintain tonal depth.
*   **DON'T** use standard "Material Design" shadows. They feel too "software" and not "premium."
*   **DON'T** use traditional grids for everything. If you have three items, try a 2+1 layout with varying heights to keep the eye moving.
*   **DON'T** use full-opacity white text for everything. Use `on-surface-variant` (#a4ada7) for secondary information to maintain a high-tech, layered hierarchy.