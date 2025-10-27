# Design Guidelines for "The Slave's Gambit"

## Design Approach

**Reference-Based Approach**: This intimate two-player ritual game requires a unique aesthetic that evokes luxury, mystery, and sensuality. Draw inspiration from high-end gaming experiences (Cult of the Lamb's dark ritual aesthetics) combined with luxury app interfaces (Calm app's premium feel), while maintaining complete originality in execution.

**Core Design Principles**:
- Intimate Luxury: Every element should feel precious, deliberate, and crafted
- Atmospheric Depth: Visual hierarchy through layering, shadows, and glow effects
- Ritualistic Progression: Visual feedback that celebrates each completed action
- Power Dynamic Clarity: Distinct visual language for Master vs. Slave interfaces

---

## Typography

**Font Families**:
- Primary Display: `Cinzel` or `Playfair Display` (serif) - for titles, headings, and the main "The Slave's Gambit" title
- Secondary UI: `Montserrat` or `Inter` (sans-serif) - for body text, buttons, and interface elements
- Monospace: `Roboto Mono` - for password inputs and technical elements

**Type Scale**:
- Display Title (Main Menu): text-6xl to text-7xl, font-serif, font-bold
- View Headers: text-4xl, font-serif, font-semibold
- Level Titles: text-3xl, font-serif
- Modal Titles: text-2xl, font-serif
- Body Text: text-base, font-sans
- UI Labels: text-sm, font-sans, uppercase tracking-wide
- Captions: text-xs, font-sans

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 24, and 32 for consistent rhythm
- Tight spacing: p-2, gap-2 (icons, compact lists)
- Standard spacing: p-4, gap-4, m-4 (cards, form elements)
- Section spacing: p-8, py-12, gap-8 (view containers, large components)
- Generous spacing: p-16, py-24, gap-16 (main views, map sections)

**Container Strategy**:
- Full-screen views: w-full h-screen with appropriate padding
- Central cards (Main Menu, Contract): max-w-2xl mx-auto centered vertically
- Wide views (Master Console, Map): max-w-7xl mx-auto
- Modals: max-w-lg for task modal, max-w-4xl for judgement view

**Grid Systems**:
- Master Console Tabs: Single column stack with clear section dividers
- Task Lists: Single column with comfortable spacing (gap-4)
- Submission Review: Single column checklist with generous item height
- Map Waypoints: Positioned absolutely along SVG path coordinates

---

## Component Library

### Navigation & Controls

**Main Menu Card**:
- Centered card with backdrop-blur-sm and subtle border glow
- Buttons stacked vertically with gap-4
- Primary button ("Begin Your Trial"): Larger, prominent crimson treatment
- Secondary buttons: Outlined style with hover glow
- Bottom icons: Positioned absolutely in corners, circular with subtle background

**Back Buttons**:
- Fixed top-left position (top-4 left-4)
- Icon + text combination
- Subtle hover state with slight translation

**Navigation Icons** (Music, Key):
- Size: w-12 h-12
- Circular background with backdrop blur
- Icon size: w-6 h-6 centered
- Hover: Gentle scale and glow

### Form Elements

**Text Inputs**:
- Background: Semi-transparent with backdrop blur
- Border: 1px solid with subtle glow on focus
- Padding: px-4 py-3
- Font: text-base
- Rounded: rounded-lg

**Textareas** (Task Editor, Petition):
- Minimum height: min-h-32 for tasks, min-h-24 for petitions
- Scrollable with custom scrollbar styling
- Same styling as text inputs

**Checkboxes**:
- Custom styled with crimson accent
- Size: w-5 h-5
- Label spacing: gap-3

**Sliders** (Rating):
- Full-width track with gradient fill
- Thumb: Larger circular handle with shadow
- Labels at min/max positions
- Current value display above thumb

**Buttons**:
- Primary: Solid fill, text-base, px-8 py-3, rounded-lg, font-semibold
- Secondary: Outlined with 1px border, same padding
- Small: px-4 py-2, text-sm
- Icon buttons: p-2, rounded-full
- Hover states: Subtle glow and slight scale (transform scale-105)
- Active states: Slight scale down (scale-95)
- Background blur for buttons on map/images

### Data Display

**Contract Display**:
- Scrollable container: max-h-[70vh] with custom scrollbar
- Headings: text-2xl, font-serif, mb-4
- Paragraphs: text-base, leading-relaxed, mb-6
- Checkbox lists: gap-3, mb-8
- "Accept" button: Fixed at bottom with gradient overlay above for scroll indication

**Task Modal**:
- Three-step progression clearly delineated
- Step 1 (Task): Large text display, scrollable if needed
- Step 2 (Rating): Slider with clear labels and current value
- Step 3 (Petition): Textarea with character count
- Navigation: "Next"/"Submit" buttons at bottom-right
- Step indicators: Subtle dots or progress bar at top

**Submission Review**:
- List items: Card-style with p-6, gap-6 between items
- Each item shows: Level, Task text (truncated), Rating, Petition (full)
- Checkbox: Prominent on left side
- Visual separation: Border or shadow between items

**Winnings Display**:
- Celebratory header with confetti or sparkle graphic element
- List: Larger text (text-lg), decorative bullets, generous spacing (gap-6)
- Each reward: Slight entrance animation (fade and slide)

### Map & Game Elements

**Map Container**:
- Full viewport height minus header
- Horizontal scroll container that moves smoothly between levels
- Three level sections positioned side-by-side, each full viewport width
- Overflow hidden with smooth CSS transitions for panning

**Path Visualization**:
- SVG-based crimson line (stroke-width: 3-4px)
- Glowing effect: filter drop-shadow
- Animation: stroke-dashoffset for drawing effect
- Gradient: Subtle fade from darker to brighter crimson

**Waypoints (Stops)**:
- Inactive "X": Charcoal stroked X, opacity-60, size: 32x32px
- Active "X": Same size but glowing crimson with pulsing animation (animate-pulse)
- Completed: Golden compass rose SVG icon, same size, subtle rotation animation on completion
- Clickable area: Larger than visual (44x44px minimum) for accessibility
- Hover on active: Slight scale increase

**Level Transition**:
- "Proceed" button: Appears at right edge of current level
- Styled as primary button with forward arrow icon
- Transition: 1-2 second smooth slide animation (transform translateX)

### Overlays & Modals

**Modal Structure**:
- Backdrop: Fixed overlay with backdrop-blur-md and dark opacity
- Card: Centered, max-w-lg, p-8, rounded-2xl
- Close button: Top-right corner, icon only
- Content: Scrollable if tall
- Entrance animation: Fade in backdrop, scale and fade modal content

**Password Gate**:
- Small modal (max-w-sm)
- Single input with masked characters
- Submit button below
- Error state: Shake animation and error text

---

## Visual Treatments

**Shadows & Depth**:
- Subtle cards: shadow-lg
- Elevated modals: shadow-2xl
- Glowing elements: Custom box-shadow with crimson/gold color
- Layering: Use z-index deliberately (map: 0, UI: 10, modals: 50)

**Animations**:
- Path drawing: 0.8s ease-out per segment
- Waypoint completion: 0.4s scale and rotate for compass rose
- Level pan: 1.2s ease-in-out
- Pulse (active waypoint): 2s infinite
- Modal entrance: 0.3s ease-out
- Button hovers: 0.2s ease-in-out
- Use `transition-all` sparingly, prefer specific properties

**Scrollbars**:
- Custom thin scrollbar (w-2)
- Track: Semi-transparent
- Thumb: Crimson accent with rounded edges

---

## Accessibility

- All interactive elements minimum 44x44px touch target
- Focus states: Clear crimson outline with offset
- Keyboard navigation: Tab order follows logical flow
- ARIA labels on icon-only buttons
- High contrast maintained between text and backgrounds (4.5:1 minimum)
- Skip links for map navigation
- Screen reader announcements for waypoint state changes

---

## Images

**Map Background Illustration**:
- Full-width, full-height SVG or high-resolution PNG
- Top-down view of mystical jungle map on crimson parchment/leather texture
- Illustrated elements: Ornate borders, subtle intimacy props (whips, silk, collars rendered as elegant line art), dark foliage
- Three distinct visual regions (left to right) showing progression in intensity
- Placement: z-index 0, serves as background for entire map view
- Style: Dark fantasy cartography with Art Nouveau influences

**Decorative Elements**:
- Golden compass rose SVG for completed waypoints
- Ornate frame elements for modal headers
- Subtle texture overlays for cards and containers

---

## Color Palette Reference

While specific color values are defined later, the palette structure consists of:
- Background: Deep charcoal tones
- Primary accent: Crimson (for paths, active states, primary actions)
- Success/completion: Gold (for completed waypoints, granted rewards)
- Neutrals: Grays for secondary text and borders
- Overlays: Semi-transparent darks with blur effects