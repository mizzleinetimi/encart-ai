# Kiroween Mode Design

## Visual Effects Architecture

### CSS Animation Layers
```
┌─────────────────────────────────────────┐
│ Layer 4: Static Noise Overlay           │
│ (SVG noise filter, 2% opacity)          │
├─────────────────────────────────────────┤
│ Layer 3: Scanline Effect                │
│ (Repeating gradient, animated)          │
├─────────────────────────────────────────┤
│ Layer 2: Glitch Animation               │
│ (Transform + text-shadow on titles)     │
├─────────────────────────────────────────┤
│ Layer 1: Base Dark Theme                │
│ (Purple/green color palette)            │
└─────────────────────────────────────────┘
```

### Color Palette
```
Background:     #1A1A2E (Dark purple)
Dark:           #0F0F1A (Near black)
Accent Green:   #00FF88 (Neon green)
Accent Magenta: #FF0066 (Hot pink)
Accent Cyan:    #00FFFF (Cyan)
Text:           #C0C0C0 (Silver)
```

## Correctness Properties

### CP1: Glitch Animation Timing
Glitch effects MUST occur at irregular intervals (not constant) to create unease.

### CP2: Scanline Authenticity
Scanlines MUST be 2-4px apart and animate vertically to simulate CRT display.

### CP3: Haunted Footnote Flicker
Footnotes MUST flicker at random intervals, not constant blinking.

### CP4: Lost Page Styling
Corrupted sections MUST use diagonal stripe pattern and dashed borders.

### CP5: Sound Design (Future)
If audio is added, it MUST use VHS-era sound effects (tape warble, static).

## Content Generation Rules

### Eerie Cross-References
- Reference non-existent entries
- Use mysterious names (The Vanishing, Threshold Events)
- Include [ENTRY NOT FOUND] placeholders
- Reference "lost pages" and "missing sections"

### Haunted Footnotes
- Reference unknown users
- Use impossible timestamps (3:33 AM)
- Suggest something is watching
- Reference modifications by [USER UNKNOWN]

### Corrupted Data
- Include [REDACTED] sections
- Reference classified information
- Mention impossible dates
- Suggest data corruption
