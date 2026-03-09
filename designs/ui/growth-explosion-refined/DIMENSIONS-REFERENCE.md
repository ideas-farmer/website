# Dimensions & Positioning Reference

## Continuous Growth Field - Technical Specifications

**For Engineers**: Pixel-perfect implementation guide

---

## Section Container

```
┌─────────────────────────────────────────────────────────┐
│  Padding: 96px (top/bottom) × 48px (left/right)        │
│  Background: white                                       │
│  Max-width: 1400px                                       │
│  Position: relative                                      │
│  Overflow: hidden                                        │
└─────────────────────────────────────────────────────────┘
```

---

## Growth Field Container

**Dimensions:**
- Total height: `700px`
- Max width: `1400px`
- Position: `relative`
- Margin: `0 auto` (centered)

**Layer Stack (bottom to top):**
```
Layer 3 (z-10): Step Cards Grid
Layer 2 (z-2):  Continuous Growth SVG
Layer 1 (z-1):  Field Ground
```

---

## Field Ground Layer

```
Position: absolute
Bottom: 0
Left: 0
Right: 0
Height: 120px
Border-radius-top: 80px
Z-index: 1

Background Gradient:
  Top (0%):    rgba(107, 93, 72, 0.2)
  Middle (50%): rgba(107, 93, 72, 0.4)
  Bottom (100%): rgba(107, 93, 72, 0.6)
```

---

## Continuous Growth SVG

**Canvas:**
- ViewBox: `0 0 1400 550`
- Position: `absolute`
- Bottom: `50px` (from container bottom)
- Left: `0`
- Right: `0`
- Height: `550px`
- Z-index: `2`

### Growth Stage Positions

#### Stage 1: Seed
```
X Position: 100
Y Position (from bottom): 500
Height above ground: ~50px
Elements:
  - Seed ellipse: rx=18, ry=25
  - Soil mound: rx=50, ry=15
  - Stem: 4px stroke
```

#### Stage 2: Sprout
```
X Position: 450
Y Position (from bottom): 390
Height above ground: ~110px
Elements:
  - Stem height: 60px (stroke-width: 8px)
  - Leaves: 2 (20×35px, 18×32px)
  - Roots: 5 paths
  - Soil mound: rx=55, ry=18
```

#### Stage 3: Growing Plant
```
X Position: 850
Y Position (from bottom): 220
Height above ground: ~280px
Elements:
  - Stem height: 180px (stroke-width: 12px)
  - Leaves: 6 (30-35×50-58px each)
  - Roots: 6 paths
  - Soil mound: rx=70, ry=22
```

#### Stage 4: Full Harvest
```
X Position: 1200
Y Position (from bottom): 80
Height above ground: ~420px
Elements:
  - Stem height: 320px (stroke-width: 16px)
  - Leaves: 8 (40-50×73-80px each)
  - Fruits: 5 circles (r=12-14px)
  - Roots: 8 paths
  - Soil mound: rx=90, ry=28
```

### Background Elements

**Sky Gradient:**
```
Rectangle: 0, 0, 1400, 400
Gradient: Linear (top to bottom)
  - Start: #c8dfe8 (opacity 0.3)
  - End: #faf9f6 (opacity 0)
```

**Sun:**
```
Position: 1300, 100
Outer circle: r=80, opacity=0.5
Inner circle: r=60, opacity=0.7
Fill: #f5d97d
```

**Growth Path Connector:**
```
Path: M 100 500 Q 100 480 120 460 Q 450 420 500 350 Q 550 280 650 250 Q 850 200 950 150 Q 1100 80 1300 50
Stroke: #9bc490
Stroke-width: 8px
Opacity: 0.3
```

---

## Step Cards Grid

**Grid Layout:**
- Display: `grid`
- Columns: `repeat(4, 1fr)`
- Gap: `32px` (2rem)
- Padding-top: `60px`
- Z-index: `10`

### Card Dimensions

**Base Card:**
```
Border-radius: 32px
Padding: 40px 32px
Min-height: 320px
Border: 4px solid #b8c399
Background: rgba(255, 255, 255, 0.98)
Backdrop-filter: blur(10px)
```

**Card Transforms (Initial State):**

| Card | Rotation | Y-Offset |
|------|----------|----------|
| 1    | -1.5deg  | +40px    |
| 2    | +1deg    | +20px    |
| 3    | -0.5deg  | 0px      |
| 4    | +1deg    | -20px    |

**Card on Hover:**
```
Rotation: 0deg
Y-Offset: -15px (lift up)
Scale: 1.05
Border: 5px solid #3a6237
Background: rgba(255, 255, 255, 1)
```

---

## Card Content Dimensions

### Step Number
```
Font-size: 56px (3.5rem)
Font-weight: 700
Color: #9bc490
Opacity: 0.3
Line-height: 1
Margin-bottom: 16px
```

### Step Icon
```
Width: 90px
Height: 90px
Border-radius: 50%
Background: linear-gradient(135deg, #3a6237, #9bc490)
Font-size: 40px (2.5rem)
Margin: 0 auto 24px
Box-shadow: 0 10px 20px rgba(58, 98, 55, 0.25)

On Hover:
  - Scale: 1.3
  - Rotate: -15deg
```

### Step Title (h3)
```
Font-size: 29.6px (1.85rem)
Font-family: Libre Baskerville
Font-weight: 700
Color: #1a2e19
Margin-bottom: 16px
Text-align: center
```

### Step Description
```
Font-size: 16.8px (1.05rem)
Font-family: Source Sans 3
Font-weight: 400
Line-height: 1.7
Color: #1a2e19
Opacity: 0.75
Text-align: center
```

---

## Spacing System

### Vertical Spacing
```
Section padding-top:    96px
Section padding-bottom: 128px (includes extra space for roots)
Header margin-bottom:   80px
Cards to ground:        Variable (per transform)
```

### Horizontal Spacing
```
Section padding-left:   48px
Section padding-right:  48px
Card gap:              32px
Content padding:       40px (vertical) × 32px (horizontal)
```

---

## Typography Scale

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Section Title (h2) | 72px (4.5rem) | 700 | 1.1 |
| Section Subtitle | 28px (1.75rem) | 400 | 1.6 |
| Card Number | 56px (3.5rem) | 700 | 1.0 |
| Card Title (h3) | 29.6px (1.85rem) | 700 | 1.2 |
| Card Body | 16.8px (1.05rem) | 400 | 1.7 |

---

## Color Reference

### SVG Elements

| Element | Fill | Stroke | Opacity |
|---------|------|--------|---------|
| Seed | #6b5d48 | #3a6237 (3px) | 1.0 |
| Young stems | - | #3a6237 (8px) | 1.0 |
| Mature stems | - | #3a6237 (12-16px) | 1.0 |
| Small leaves | #9bc490 | - | 0.85-0.9 |
| Medium leaves | #b8c399 | - | 0.9 |
| Large leaves | #b8d4a8 | - | 0.95 |
| Dark leaves | #8a9b7e | - | 0.9-0.95 |
| Roots | - | #6b5d48 (3-5px) | 0.5 |
| Soil mounds | #6b5d48 | - | 0.4 |
| Harvest fruits | #f5d97d | - | 0.8-0.9 |
| Sun | #f5d97d | - | 0.5-0.7 |
| Sky | #c8dfe8 | - | 0.3 |
| Growth path | - | #9bc490 (8px) | 0.3 |

### Card Elements

| Element | Color | Usage |
|---------|-------|-------|
| Background | rgba(255,255,255,0.98) | Base |
| Background hover | rgba(255,255,255,1) | Hover state |
| Border | #b8c399 (4px) | Default |
| Border hover | #3a6237 (5px) | Hover state |
| Number | #9bc490 @ 0.3 opacity | Large background number |
| Icon background | linear-gradient(135deg, #3a6237, #9bc490) | Gradient |
| Title text | #1a2e19 | Heading |
| Body text | #1a2e19 @ 0.75 opacity | Paragraph |

---

## Shadow Specifications

### Card Shadows
```css
Default:
  box-shadow:
    0 5px 15px rgba(58, 98, 55, 0.15),
    0 15px 35px rgba(58, 98, 55, 0.1);

Hover:
  box-shadow:
    0 10px 25px rgba(58, 98, 55, 0.25),
    0 25px 50px rgba(58, 98, 55, 0.2);
```

### Icon Shadows
```css
Default:
  box-shadow: 0 10px 20px rgba(58, 98, 55, 0.25);

Hover:
  box-shadow: 0 15px 30px rgba(58, 98, 55, 0.35);
```

---

## Transition Specifications

### Card Transitions
```css
transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Icon Transitions
```css
transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
```

**Easing Breakdown:**
- Cubic bezier: (0.34, 1.56, 0.64, 1)
- Type: Elastic ease-out
- Creates subtle "bounce" effect on hover

---

## Responsive Breakpoints

### Desktop (1440px+)
- Container: 1400px max-width
- Cards: 4 columns
- SVG: Full size (1400×550)
- Font sizes: Base scale

### Large Tablet (1024px - 1439px)
- Container: 1200px max-width
- Cards: 4 columns (narrower)
- SVG: Scale to 85%
- Font sizes: -5%

### Tablet (768px - 1023px)
- Container: 900px max-width
- Cards: 2 columns × 2 rows
- SVG: Simplified or removed
- Font sizes: -10%

### Mobile (< 768px)
- Container: Full width - 32px padding
- Cards: 1 column (stacked)
- SVG: Minimal or removed
- Font sizes: -15%

---

## Z-Index Strategy

```
Layer 10: Step cards (interactive, must be on top)
Layer 3:  Card hover shadows (projected upward)
Layer 2:  Continuous growth SVG (visual story)
Layer 1:  Field ground (foundation)
Layer 0:  Background botanicals (ambient)
```

**Rule**: Always maintain this hierarchy. Cards must never go behind the field.

---

## Print Reference

**Quick Copy-Paste Values:**

```
Section Container:
  padding: 96px 48px
  max-width: 1400px
  background: white

Growth Field:
  height: 700px
  position: relative

Field Ground:
  height: 120px
  bottom: 0
  border-radius: 80px 80px 0 0
  z-index: 1

Growth SVG:
  viewBox: 0 0 1400 550
  height: 550px
  bottom: 50px
  z-index: 2

Step Cards Grid:
  grid-template-columns: repeat(4, 1fr)
  gap: 32px
  padding-top: 60px
  z-index: 10

Card:
  border-radius: 32px
  padding: 40px 32px
  min-height: 320px
  border: 4px solid #b8c399
  background: rgba(255, 255, 255, 0.98)

Card Offsets:
  Card 1: rotate(-1.5deg) translateY(40px)
  Card 2: rotate(1deg) translateY(20px)
  Card 3: rotate(-0.5deg) translateY(0px)
  Card 4: rotate(1deg) translateY(-20px)

Card Hover:
  rotate(0deg) translateY(-15px) scale(1.05)
```

---

**Reference Complete**
Use this document alongside the HTML file for pixel-perfect implementation.
