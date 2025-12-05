# Article Generator Design

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    User Interface                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │ Search Bar  │  │  Sidebar    │  │  Article Panel  │  │
│  └──────┬──────┘  └──────┬──────┘  └────────┬────────┘  │
└─────────┼────────────────┼──────────────────┼───────────┘
          │                │                  │
          ▼                ▼                  ▼
┌─────────────────────────────────────────────────────────┐
│                    State Management                      │
│  ┌─────────────────────────────────────────────────┐    │
│  │  Zustand Store: mode, currentArticle, history   │    │
│  └──────────────────────┬──────────────────────────┘    │
└─────────────────────────┼───────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  Article Generator                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │ Retro Layer  │  │ Enhancement  │  │  Kiroween    │   │
│  │  Generator   │  │   Layer      │  │   Effects    │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────┘
```

## Correctness Properties

### CP1: Tone Consistency
Every generated article in 1998 mode MUST use neutral, academic language without modern slang or post-1998 references.

### CP2: Structure Completeness
Every article MUST contain: title, category, body (3-5 paragraphs), ASCII art, and see-also references.

### CP3: Enhancement Separation
The 2025 Expansion section MUST be visually distinct and clearly labeled as modern augmentation.

### CP4: Kiroween Atmosphere
Kiroween mode articles MUST include at least one: [REDACTED] section, haunted footnote, or lost page reference.

### CP5: Cross-Reference Validity
All "See also" links MUST be clickable and generate valid articles when clicked.

## Data Models

```typescript
interface Article {
  id: string;
  title: string;
  content: string;           // Retro article body
  asciiArt?: string;         // ASCII illustration
  seeAlso: string[];         // Cross-references
  category: string;          // Classification
  generatedAt: Date;
  enhancement?: ArticleEnhancement;
}

interface ArticleEnhancement {
  deeperExplanation: string;
  examples: string[];
  timeline?: TimelineEntry[];
  analogies: string[];
}
```

## Generation Flow

1. User enters search query
2. System determines current mode (1998/Enhanced/Kiroween)
3. LLM generates retro article with appropriate tone
4. If Enhanced/Kiroween: LLM generates enhancement layer
5. Article stored in state and displayed
6. Topic added to A-Z index and history
