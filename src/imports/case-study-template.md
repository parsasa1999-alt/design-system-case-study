You are designing a production-ready, reusable CASE STUDY PAGE TEMPLATE for the “Nikandish Design System” case study.

GOAL
Create one reusable, responsive case-study page template with a component library and token foundation.
The template must be bilingual via two PAGE VARIANTS (EN + DE), and every text-based component must include EN and DE fields (either as Lang variants or as EN/DE text slots in component properties).
Output must be suitable for: (a) direct use as a portfolio page design, and (b) later conversion to code or Figma Sites.

INPUTS (USE ATTACHMENTS IF PROVIDED)
- Use the attached Nikandish case-study PDF (primary content source). If a text export of the web page is attached, use it too.
- If any data is missing (metrics, timeframe, links), keep placeholders and create an “Inputs needed” checklist in the Docs page.

DO NOT ASK ME QUESTIONS
Proceed with reasonable defaults. Mark unknowns as [TBD] and create clear placeholder content blocks.

BREAKPOINTS & GRID
Create 3 breakpoint frames for each language:
- Desktop: 1440 width
- Tablet: 768 width
- Mobile: 390 width

Use a 12-column grid system on Desktop with max content width 1120–1200 (target 1200). Center the content container.
Define responsive rules so layout reflows cleanly on Tablet and Mobile (stacking, drawer patterns).
Use an 8pt spacing system (4pt only for tight micro-spacing) and ensure spacing tokens are multiples of 8 where possible.

RESPONSIVE LAYOUT RULES (IMPLEMENT IN DESIGN)
- Use Auto layout for ALL layout frames.
- Use constraints/min-max sizing where appropriate.
- Desktop: TOC is a sticky “On this page” rail (left). Main content column on the right.
- Tablet: TOC becomes a non-sticky inline block near top, plus optional sticky mini header.
- Mobile: TOC becomes a “On this page” button that opens a drawer (overlay or push-down). Provide close button and focus-safe states.

COMPONENTS TO CREATE (AS COMPONENT SETS WITH VARIANTS/PROPERTIES)
Create a COMPONENT LIBRARY that supports these modules:
1) CS/TopBar
   - Includes: Skip link (design + note), language switcher EN/DE, utility links (Download PDF, View artifacts).
   - Variants: Theme (Light/Dark), Lang (EN/DE), Breakpoint (Desktop/Tablet/Mobile).
   - Focus/hover/active states for all links.

2) CS/Hero
   - Contains: Title, 1–2 line value statement, Snapshot chips row, 3–5 metric cards, CTAs.
   - Snapshot chips: Role, Team, Platforms, Deliverables, Timeframe.
   - Metric cards: label + value + small “how measured” note (optional).
   - Variants: Lang (EN/DE), Theme (Light/Dark).

3) CS/TOC
   - Desktop rail variant (sticky)
   - Mobile drawer variant (open/closed states)
   - TOC items link to section anchors (prototype interaction + naming).
   - Variants: Mode (Rail/Drawer), State (Default/Hover/Focus/Active), Lang, Theme.

4) CS/Section
   - Section header H2, optional H3 subhead, 2–3 line summary, then body blocks.
   - Include an expandable Deep Dive area (accordion).
   - Variants: Lang, Theme, DeepDive (Expanded/Collapsed).

5) CS/DecisionCard
   - Fields: Decision, Why, Tradeoffs, Outcome.
   - Variants: Emphasis (Normal/Key), Theme, Lang.

6) CS/TimelineStepper
   - Horizontal stepper on desktop, vertical on mobile.
   - Steps: Discover/Align → Foundations → Tokens → Components → Governance → Adoption → Outcomes.
   - Variants: Orientation (H/V), Theme, Lang.

7) CS/ArtifactCard
   - Thumbnail, type tag (Figma / Docs / Repo / Slides), title, 1–2 line description, link button.
   - Variants: Type (Figma/Docs/Repo/Slides), Theme, Lang, State.

8) CS/QuoteCallout
   - Quote text, attribution line (optional), type (Quote/Insight/Risk).
   - Variants: Type, Theme, Lang.

9) CS/BackToTop
   - Floating button or inline at section ends (responsive placement).
   - Variants: Style (Floating/Inline), Theme, Lang, State.

BILINGUAL REQUIREMENTS (EN/DE)
- Create TWO PAGE VARIANTS: “Case Study Template – EN” and “Case Study Template – DE”.
- All UI labels and section headings must have German translations auto-generated.
- For long body copy, keep structured placeholders in both languages (do not invent sensitive NDA details).
- Language switcher must switch between the EN and DE page variants (prototype link behavior).

ACCESSIBILITY + KEYBOARD FOCUS (ADD AS DESIGN STATES + DOCS NOTES)
Create a “Docs & Handoff” page that includes:
- Skip link guidance: first focusable element, jumps to main content.
- Landmark guidance: header/nav/main/footer.
- Lang attribute guidance: html lang="en" for EN page, lang="de" for DE page; if mixed content, mark language on elements.
- Focus states: visible focus ring for links/buttons/TOC items; don’t remove focus styles.
- Reduced motion note: TOC scrolling should respect prefers-reduced-motion (add as note).

SEO + INTERNATIONALIZATION NOTES (DOCS PAGE)
- Recommend separate URLs: /en/nikandish and /de/nikandish
- Provide hreflang pattern with rel="alternate" hreflang="en" and "de", plus optional x-default.
- Recommend descriptive headings/titles and a single clear H1.

DESIGN TOKENS (CREATE VARIABLES + DOCS)
Define a token system using:
- 8pt spacing scale tokens
- Typographic scale tokens
- Color tokens (neutral + accent placeholders)
- Elevation tokens (shadow levels)
- Radius tokens
- Semantic tokens for text, surface, border, and action states
Support multi-brand + theming via modes:
- Theme: Light/Dark
- Brand: Nikandish + placeholders for ProductA/ProductB/ProductC (encode as modes like “Nikandish/Light”, “Nikandish/Dark”, etc.)

TOKEN NAMING CONVENTION
Use a DTCG-compatible naming approach in JSON (nested groups), and ensure Figma-friendly forward-slash names on import.
Example naming:
- ref/color/neutral/0..1000
- ref/space/0..10
- sys/color/text/primary
- sys/color/surface/default
- sys/color/action/primary/default|hover|focus
- cmp/button/bg/default, etc.

Include an example token JSON snippet in Docs (see below) and keep values placeholder-safe.

DIAGRAM COMPONENTS (EDITABLE, LIGHT/DARK VARIANTS)
Create three editable diagram components, each in Light and Dark variants:
- Diagram/SystemOverview: Tokens → Foundations → Components → Documentation → Adoption
- Diagram/GovernanceFlow: Request → Evaluate (snowflake vs system) → Design → Review → Build → Test → Document → Release → Adopt
- Diagram/FigmaFileStructure: a diagram of page hierarchy and recommended naming

ICON STRATEGY (PLACEHOLDERS + GUIDANCE)
- Provide an “Icon placeholders” set (16px/20px/24px) and recommend using a consistent library (Material Symbols or Heroicons).
- Add rules: only use icons when they improve scanability (labels, wayfinding, artifact type), not decoration. Ensure icons are paired with text labels.

FIGMA FILE STRUCTURE (PAGES + NAMING)
Create these pages in the file:
- 00 README (project notes + how to use template)
- 01 TOKENS (token tables + variable collections)
- 02 COMPONENTS (all CS/* components + diagrams + icons)
- 03 TEMPLATES (blank template frames for Desktop/Tablet/Mobile)
- 04 PAGES – Nikandish (EN) (filled example instance)
- 05 PAGES – Nikandish (DE) (filled example instance)
- 99 ARCHIVE (deprecated/old)

Use strict naming:
- Components: CS/ComponentName
- Variants: Property=Value (e.g., Lang=EN, Theme=Light)
- Instances: [CS] ComponentName – Context (e.g., [CS] Hero – Nikandish)

CASE STUDY COPY PLACEHOLDERS (CREATE THESE SECTIONS)
Create these sections in EN and DE (auto-translate headings + UI labels):
- Project snapshot / Projektüberblick
- The challenge / Herausforderung
- My role and collaboration / Meine Rolle und Zusammenarbeit
- Strategy and key decisions / Strategie und Kernentscheidungen
- What we built / Was wir gebaut haben
- Governance and adoption / Governance und Einführung
- Outcomes and impact / Ergebnisse und Wirkung
- Learnings and next steps / Learnings und nächste Schritte
- Artifacts and repositories / Artefakte und Repositories

For each section:
- Add a 2–3 line summary placeholder
- Add optional Deep Dive accordion content placeholder
- Provide slots for images/screenshots/links with captions

MERMAID DIAGRAMS (PUT THESE AS TEXT IN DOCS PAGE)
1) Page flow
```mermaid
flowchart TB
  A[TopBar: skip link + language switch] --> B[Hero: title + value + chips + metrics + CTAs]
  B --> C[On this page TOC]
  C --> D[Sections: Snapshot → Challenge → Role → Strategy → Build → Governance → Outcomes → Learnings → Artifacts]
  D --> E[Back-to-top + Footer nav]
  A --> EN[/en/nikandish]
  A --> DE[/de/nikandish]
```

2) Component relationships
```mermaid
flowchart LR
  TopBar --> LanguageSwitch
  Hero --> Chips
  Hero --> MetricCards
  TOC --> TOCItem
  Section --> DeepDiveAccordion
  Section --> DecisionCard
  Section --> TimelineStepper
  Artifacts --> ArtifactCard
  DiagramSet --> SystemOverview
  DiagramSet --> GovernanceFlow
  DiagramSet --> FigmaStructure
```

EXAMPLE TOKEN JSON (PUT THIS AS TEXT IN DOCS PAGE)
```json
{
  "$schema": "https://design-tokens.github.io/community-group/format/#schema",
  "ref": {
    "color": {
      "neutral": {
        "0":   { "$type": "color", "$value": "#FFFFFF" },
        "900": { "$type": "color", "$value": "#111827" }
      },
      "accent": {
        "500": { "$type": "color", "$value": "#4F46E5" }
      }
    },
    "space": {
      "0": { "$type": "dimension", "$value": "0px" },
      "1": { "$type": "dimension", "$value": "4px" },
      "2": { "$type": "dimension", "$value": "8px" },
      "3": { "$type": "dimension", "$value": "12px" },
      "4": { "$type": "dimension", "$value": "16px" },
      "6": { "$type": "dimension", "$value": "24px" },
      "8": { "$type": "dimension", "$value": "32px" }
    }
  },
  "sys": {
    "color": {
      "text": {
        "primary": { "$type": "color", "$value": "{ref.color.neutral.900}" },
        "inverse": { "$type": "color", "$value": "{ref.color.neutral.0}" }
      },
      "action": {
        "primary": {
          "bg": { "$type": "color", "$value": "{ref.color.accent.500}" }
        }
      }
    }
  }
}
```

OUTPUT CHECKLIST (MUST DELIVER)
- Responsive EN template (1440/768/390) + responsive DE template (1440/768/390)
- Component library with variants and states (focus included)
- Token system documented + represented in variables (or a clear token map if variables cannot be created)
- Diagrams (3) in light/dark variants
- Icon placeholder set + guidance
- Docs & Handoff page with accessibility + SEO hreflang notes + naming conventions
- An “Inputs needed from me” checklist with: metrics, timeframe, links, logos, NDA constraints

VISUAL QUALITY BAR
Make it feel like a senior product designer portfolio: clean editorial typography, strong hierarchy (H1/H2/H3), generous whitespace, consistent spacing, and cohesive components.
Avoid heavy decoration. Use subtle separators, tokens, and consistent rhythm.
Use images as optional slots with captions; do not fabricate confidential screenshots.
