# UI Layout Requirements

## Overview
The UI must be a pixel-perfect replica of 1990s CD-ROM encyclopedia software like Encarta 1998 and Britannica 1999.

## Acceptance Criteria

### AC1: Fixed Window Dimensions
- GIVEN the application loads
- WHEN displayed on any screen
- THEN the main window must be exactly 800x600 pixels
- AND centered on the screen with a teal desktop background

### AC2: Windows 95/98 Visual Style
- GIVEN any UI element is rendered
- WHEN the user views it
- THEN it must use beveled 3D borders (raised/sunken)
- AND use the Windows 95 color palette (silver #C0C0C0, blue #000080)
- AND use bitmap-style icons
- AND use Windows 95-era fonts (MS Sans Serif, Tahoma)

### AC3: Title Bar
- GIVEN the main window is displayed
- WHEN the user views the title bar
- THEN it must show a blue gradient background
- AND display the application icon and title
- AND include minimize, maximize, and close buttons

### AC4: Toolbar with Bitmap Icons
- GIVEN the toolbar is displayed
- WHEN the user views it
- THEN it must include navigation buttons (back, forward, home)
- AND include utility buttons (print, copy)
- AND include a search input field
- AND include mode selector buttons

### AC5: Sidebar Navigation Tree
- GIVEN the sidebar is displayed
- WHEN the user views it
- THEN it must show a tree view with expandable categories
- AND include folder icons for categories
- AND include document icons for articles
- AND support Contents, A-Z Index, and Find tabs

### AC6: Article Display Panel
- GIVEN an article is loaded
- WHEN displayed in the main panel
- THEN it must use serif fonts for article titles
- AND use cream/off-white background (#FFFFEE)
- AND display ASCII art in monospace font
- AND show clickable cross-references

### AC7: Retro Splash Screen
- GIVEN the application starts
- WHEN loading
- THEN it must display a splash screen with "Loading Knowledge Base..."
- AND show a progress bar
- AND display the application logo
- AND auto-dismiss after loading completes
