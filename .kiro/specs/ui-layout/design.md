# UI Layout Design

## Visual Specifications

### Color Palette
```
Windows 95 System Colors:
- Background:     #C0C0C0 (Silver)
- Dark Border:    #808080 (Gray)
- Darker Border:  #404040 (Dark Gray)
- Light Border:   #DFDFDF (Light Gray)
- White:          #FFFFFF
- Title Blue:     #000080 (Navy)
- Title Gradient: #000080 → #1084D0

Article Colors:
- Background:     #FFFFEE (Cream)
- Link:           #0000CC (Blue)
- Visited Link:   #551A8B (Purple)
```

### Typography
```
UI Elements:     MS Sans Serif, Tahoma, Arial (11px)
Article Titles:  Times New Roman, Georgia (24px, bold)
Article Body:    Times New Roman, Georgia (14px)
ASCII Art:       Courier New (11px)
```

### Beveled Border Styles
```css
/* Raised (buttons, panels) */
border-color: #FFFFFF #404040 #404040 #FFFFFF;

/* Sunken (input fields, content areas) */
border-color: #404040 #FFFFFF #FFFFFF #404040;
```

## Component Hierarchy

```
MainWindow (800x600)
├── TitleBar (20px height)
│   ├── Icon + Title
│   └── Window Buttons (_, □, ×)
├── MenuBar (20px height)
│   └── File | Edit | View | Go | Favorites | Tools | Help
├── Toolbar (28px height)
│   ├── Navigation Buttons
│   ├── Separator
│   ├── Utility Buttons
│   ├── Search Input
│   └── Mode Selector
├── ContentArea (flex)
│   ├── Sidebar (180px width)
│   │   ├── Tab Bar (Contents | A-Z | Find)
│   │   └── Tree View / Index / Search
│   └── ArticlePanel (flex)
│       ├── Article Title
│       ├── Category
│       ├── ASCII Art
│       ├── Body Paragraphs
│       ├── See Also
│       └── Enhancement Panel (if enabled)
└── StatusBar (22px height)
    └── Status Sections
```

## Correctness Properties

### CP1: Pixel Dimensions
Window MUST be exactly 800x600 pixels, no responsive scaling.

### CP2: Bevel Consistency
All raised elements use white/dark border pattern; all sunken use dark/white.

### CP3: Font Stack
UI fonts MUST fall back through: MS Sans Serif → Tahoma → Arial.

### CP4: Icon Style
All icons MUST be emoji or bitmap-style, no modern vector icons.

### CP5: Scrollbar Style
Scrollbars MUST use Windows 95 style with arrow buttons and checkered track.
