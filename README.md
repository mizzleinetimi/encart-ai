# 📚 ENCART-AI

> A full resurrection of 1990s CD-ROM encyclopedias, powered by modern LLM technology.

```
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ███████╗███╗   ██╗ ██████╗ █████╗ ██████╗ ████████╗       ║
║   ██╔════╝████╗  ██║██╔════╝██╔══██╗██╔══██╗╚══██╔══╝       ║
║   █████╗  ██╔██╗ ██║██║     ███████║██████╔╝   ██║          ║
║   ██╔══╝  ██║╚██╗██║██║     ██╔══██║██╔══██╗   ██║          ║
║   ███████╗██║ ╚████║╚██████╗██║  ██║██║  ██║   ██║          ║
║   ╚══════╝╚═╝  ╚═══╝ ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝          ║
║                                                              ║
║              Interactive Multimedia Encyclopedia             ║
║                     1998 Edition + AI                        ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
```

## 🎯 Submission Category

**Category:** Solo Submission  
**Bonus Category:** Spooky Kiroween Mode

## 🌐 Live Demo

**Application URL:** [Coming Soon - Deploy to Vercel/Netlify]

## 🎬 Demo Video

**YouTube URL:** [3-minute demonstration video]

---

## ✨ Features

### 🖥️ Pixel-Perfect 90s UI
- Fixed 800x600 window (just like Encarta!)
- Windows 95/98 beveled panels and 3D borders
- Sidebar navigation tree with expandable categories
- Bitmap-style toolbar icons
- Retro splash screen with "Loading Knowledge Base..."
- Authentic scrollbars and button styles

### 📖 LLM-Powered Content Generation
- Generate articles on ANY topic instantly
- Neutral, academic 1990s encyclopedia tone
- ASCII art illustrations for each article
- Cross-references (all clickable and generate new articles)
- Dynamic A-Z index built as you explore
- Category-based organization

### 🎮 Three Encyclopedia Modes

| Mode | Description |
|------|-------------|
| **1998** | Pure retro encyclopedia experience - academic tone, no modern references |
| **Enhanced (2025+)** | Retro article + modern "2025 Expansion" with timelines, examples, analogies |
| **👻 Kiroween** | VHS glitch effects, haunted content, [REDACTED] sections, eerie cross-references |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/mizzleinetimi/encart-ai.git
cd encart-ai

# Install dependencies
npm install

# Set up your OpenAI API key
cp .env.example .env
# Edit .env and add your VITE_OPENAI_API_KEY

# Start development server
npm run dev
```

Open http://localhost:3000

---

## 📁 Project Structure

```
encart-ai/
├── .kiro/                      # Kiro IDE configuration
│   ├── specs/                  # Feature specifications
│   │   ├── article-generator/  # LLM content generation spec
│   │   ├── enhancement-layer/  # 2025 augmentation spec
│   │   ├── kiroween-mode/      # Spooky mode spec
│   │   └── ui-layout/          # Windows 95 UI spec
│   ├── steering/               # Tone & style guidelines
│   │   ├── encyclopedia-tone.md
│   │   └── ui-consistency.md
│   ├── hooks/                  # Agent automation hooks
│   │   ├── retro-commits.json
│   │   ├── tonal-validation.json
│   │   ├── ui-consistency.json
│   │   └── cross-reference-check.json
│   └── settings/
│       └── mcp.json            # MCP server configuration
├── src/
│   ├── components/             # React UI components
│   ├── services/               # LLM article generator
│   ├── store/                  # Zustand state management
│   ├── styles/                 # CSS (global, components, kiroween)
│   ├── types/                  # TypeScript definitions
│   └── utils/                  # Export utilities
├── package.json
└── README.md
```

---

## 🛠️ How Kiro Was Used

### Vibe Coding

The entire project was built through conversational development with Kiro. Key conversations included:

1. **Initial Vision**: Described the concept of resurrecting 1990s CD-ROM encyclopedias with LLM power. Kiro understood the nostalgic aesthetic requirements and generated pixel-perfect Windows 95 styling.

2. **Most Impressive Generation**: The complete Kiroween mode with VHS glitch effects, scanline animations, and haunted content generation. A single prompt produced:
   - CSS animations for glitch effects, scanlines, and static noise
   - Content generation with [REDACTED] sections and eerie cross-references
   - Haunted footnotes with flickering animations
   - Lost page sections with corrupted data styling

3. **Iterative Refinement**: Used follow-up prompts to fix button functionality, add suggested topics to sidebar categories, and integrate OpenAI API.

### Spec-Driven Development

Created comprehensive specs in `.kiro/specs/` for each major feature:

- **`ui-layout/`**: Defined exact pixel dimensions (800x600), color codes (#C0C0C0, #000080), font stacks, and bevel border patterns
- **`article-generator/`**: Specified the 3-5 paragraph structure, ASCII art requirements, cross-reference generation, and tone guidelines
- **`enhancement-layer/`**: Designed the 2025 Expansion panel with timeline, examples, and analogies sections
- **`kiroween-mode/`**: Documented VHS effects, haunted footnotes, lost pages, and eerie content requirements

Each spec includes:
- `requirements.md` - Acceptance criteria with GIVEN/WHEN/THEN format
- `design.md` - Architecture diagrams and correctness properties
- `tasks.md` - Implementation checklist

**Comparison to Vibe Coding**: Specs provided a structured reference that ensured consistency across the codebase. While vibe coding was faster for initial generation, specs helped maintain the exact Windows 95 aesthetic and prevented drift from the retro style.

### Steering Docs

Two steering documents in `.kiro/steering/` guide all Kiro interactions:

1. **`encyclopedia-tone.md`** (always included):
   - 1998 Mode: Neutral, academic, no contractions, no post-1998 references
   - Enhanced Mode: Modern but educational, bridges 1998 to present
   - Kiroween Mode: Subtle unease, mysterious researchers, impossible dates

2. **`ui-consistency.md`** (always included):
   - Exact color codes for Windows 95 palette
   - Font specifications (MS Sans Serif 11px for UI, Times New Roman 24px for titles)
   - Pixel dimensions for all components
   - Icon style requirements (emoji only, no modern vector icons)

**Strategy**: Using `inclusion: always` ensured every code generation respected the retro aesthetic without needing to repeat requirements.

### Agent Hooks

Four hooks in `.kiro/hooks/` automate development workflows:

1. **`retro-commits.json`** (manual trigger):
   - Generates commit messages like "Updated Knowledge Module: Volcanology 3.2"
   - Maintains CD-ROM era language in version control

2. **`ui-consistency.json`** (on CSS file save):
   - Validates colors match Windows 95 palette
   - Checks for forbidden modern CSS effects
   - Ensures pixel dimensions are fixed, not responsive

3. **`tonal-validation.json`** (on LLM service save):
   - Reviews content generation for tone consistency
   - Ensures 1998 mode avoids modern references
   - Validates Kiroween mode includes eerie elements

4. **`cross-reference-check.json`** (on ArticlePanel save):
   - Verifies all "See also" links are clickable
   - Ensures references generate new articles
   - Validates Kiroween [ENTRY NOT FOUND] handling

### MCP Integration

Configured MCP server in `.kiro/settings/mcp.json` with three tools:

1. **`generate_search_index`**: Creates inverted index from viewed articles for full-text search
2. **`build_topic_graph`**: Generates JSON graph of topic relationships from cross-references
3. **`export_article`**: Exports articles as retro-printable TXT format with ASCII borders

The MCP server enables future features like:
- Offline article caching
- Topic relationship visualization
- Print-friendly exports matching 1990s encyclopedia printouts

---

## 🎨 Technical Highlights

### Windows 95 Authenticity
- Beveled 3D borders using `border-color` pattern (white/dark for raised, dark/white for sunken)
- Exact color palette from Windows 95 system colors
- Checkered scrollbar tracks
- Title bar gradient matching original Windows

### LLM Integration
- OpenAI GPT-4o-mini for article generation
- Structured prompts with CATEGORY/ARTICLE/ASCII_ART/SEE_ALSO format
- Fallback content when API unavailable
- Mode-specific system prompts for tone control

### Kiroween Effects
- CSS `@keyframes` for glitch, scanline, and flicker animations
- SVG noise filter for static overlay
- Gradient backgrounds with purple/green horror palette
- Conditional content generation with [REDACTED] and haunted footnotes

---

## 📜 License

MIT License - See [LICENSE](LICENSE) file

---

## 🙏 Acknowledgments

- Inspired by Microsoft Encarta 1998 and Britannica CD-ROM
- Built with Kiro IDE's spec-driven development
- Powered by OpenAI GPT-4o-mini

---

*"Knowledge at your fingertips, just like 1998."* 📀
