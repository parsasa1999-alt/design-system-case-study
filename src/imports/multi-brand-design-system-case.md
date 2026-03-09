Create a desktop-first case study landing page in Figma (1440px width) optimized for a 30–40 second hiring-manager scan.
This page must be bilingual: English + German.

Bilingual rule:
- Use a language toggle at top-right: EN / DE.
- Use the English copy below verbatim for EN.
- For DE: translate the same copy into natural, professional German (not literal word-for-word), preserving meaning and tone.
- Do NOT invent metrics or add claims in either language.
- Layout must handle 25–30% longer German text: Auto Layout, no fixed-height text boxes, chips/buttons must grow or wrap.

Project:
Multi-brand design system spanning three products: Nebulox, Nikpardakht, Hi.Exchange.

Role context:
Visual Designer (Brand Identity) + Design Chapter Lead Assistant.

MANDATORY SECTION ORDER AND EXACT TITLES:
Hero
Problem & Constraints
Approach & Key Decisions
Key Evidence
Outcomes
Learnings & Next Steps
Appendix

GLOBAL DESIGN RULES:
- Visual proof > long text.
- Headings + short blocks (layer-cake scannability).
- Avoid paragraphs; prefer bullets and short callouts.
- Ensure readable contrast (don’t let chips/text fail accessibility).
- Provide reusable components: Section header, Chip, CTA row, Evidence card, Two-column box.

=====================================
ENGLISH COPY (USE VERBATIM FOR EN)
=====================================

[HERO]
Title:
Building a Multi-Brand Design System at Scale

Hero subtitle (use Option A):
As a Visual Designer and Design Chapter Lead Assistant, I helped establish brand foundations and a shared component system to reduce UI drift across 3 products (Web + Android).

Chips line (single line under subtitle):
Role: Visual Designer (Brand Identity) • Design Chapter Lead Assistant  Scope: 3 products  Platforms: Web + Android  Complexity: 4+ brands • RTL/LTR • Accessibility

At a Glance (4 bullets):
• Unified UI patterns across three products into a shared system
• Tokenized foundations to support multiple brand identities and theming
• Standardized component states/variants for Web + Android conventions
• Improved design↔engineering alignment via documentation and handoff conventions

Anchor CTAs (place right under At a Glance; labels exactly):
Primary CTA: See Key Evidence  → anchor #key-evidence
Secondary CTA: Jump to Outcomes → anchor #outcomes
Tertiary text link: Open Figma Hub (Optional) → anchor #appendix

[PROBLEM & CONSTRAINTS]
Subhead left: Problems (Before)
Bullets:
• Visual inconsistencies across products & platforms
• Repeated design decisions slowing delivery
• No shared language between design & engineering

Subhead right: Constraints & Requirements
Bullets:
• Must support 4+ brands with distinct identities
• Android & Web with native platform conventions
• RTL/LTR languages, accessibility compliance

Why it mattered (one line under the two boxes):
This lack of standards increased rework and made cross-team collaboration harder.

[APPROACH & KEY DECISIONS]
Subhead: Approach (5 steps)
Display as a horizontal stepper (one line each step label):
Audit: inventory UI patterns across products and capture inconsistencies
Foundations: define typography, color, spacing, and accessibility rules
Tokens: create semantic tokens and modes for brand/theming contexts
Components: standardize components with states/variants and platform notes
Recipes + Governance: document composable patterns and update workflow

Subhead: Key Decisions (what we standardized and why)
Bullets:
• Used semantic tokens to keep components stable while brands/theme values change
• Defined a component tiering model (primitives → components → recipes) to reduce one-offs
• Documented Web vs Android interaction states and conventions for consistent implementation

Add one small supporting visual beside this section:
Token tiers diagram placeholder (base → semantic → component).

[KEY EVIDENCE]  (anchor id #key-evidence)
Build a visual-first grid (2–3 cards per row on desktop).
Create 5 evidence cards with large image placeholders, each with title + caption:

1) Audit Snapshot (Before)
Caption:
Audit inventory revealed multiple variations of the same pattern across products, creating inconsistency and rework.

2) Token Architecture & Modes
Caption:
Semantic tokens + modes enabled multi-brand theming in one system—changing brand values without rewriting component definitions.

3) Component Anatomy (States & Variants)
Caption:
One component definition standardizes states and variants for consistent implementation across platforms.

4) Recipe Example (Composable Pattern)
Caption:
Recipes capture repeatable patterns beyond single components, accelerating page composition.

5) Before/After Consistency Across Products
Caption:
Before/after demonstrates reduced visual drift after standardizing spacing, type, and components.

Each evidence card should include a subtle “click to zoom” affordance (icon or label).

[OUTCOMES] (anchor id #outcomes)
Use subheads:
Results (what changed)
Coverage (what shipped)
Adoption (how it spread)

Outcomes (4 bullets, safe phrasing):
• More consistent UI across three products and multiple brands
• Faster reuse through standardized components and recipes
• Clearer design↔engineering alignment using shared naming, docs, and Dev Mode inspection
• Stronger baseline for RTL/LTR and accessibility-aware UI decisions

Important: If you display component/token counts, label them “Inventory-backed” and link to Appendix inventory proof.

[LEARNINGS & NEXT STEPS]
Subheads:
What worked
What I’d improve
Next milestones

Learnings (3 bullets):
• Multi-brand scaling works best when tokens express intent (semantic) rather than raw values
• Documentation and examples drive adoption more than “perfect” component completeness
• Governance is necessary early—otherwise inconsistency returns through one-off additions

[APPENDIX] (anchor id #appendix)
Subheads:
Figma Hub (by product)
Inventory snapshots (components/tokens)
Measurement notes (if any)

Figma Hub table (create a clean, boring table):
Columns: Product | Comps / UI files | Recipes library | Brand guidelines | Inventory snapshot | Notes

Row 1 (Nebulox):
Comps/UI:
https://www.figma.com/design/qS96MfV13I9qmDrt7aRIX6/Parsa---Nebulox-Comps
Recipes:
https://www.figma.com/design/38f7t7oi0qxA5Mm2yEo4as/Parsa---Nebulox-Recipes-Library
Brand:
https://www.figma.com/design/avMXuVgeLaDqRYu56XiCHj/Parsa---Nebulox-Brand-Guidelines
Inventory snapshot: TBD (add component/token count screenshot)
Notes: Links provided; ensure access permissions for reviewers.

Row 2 (Nikpardakht):
Comps/UI: TBD (add link)
Recipes: TBD
Brand: TBD
Inventory snapshot: TBD
Notes: Add one example screen + one shared component page.

Row 3 (Hi.Exchange):
Comps/UI: TBD (add link)
Recipes: TBD
Brand: TBD
Inventory snapshot: TBD
Notes: Add one RTL/LTR example if applicable.

Inventory snapshot mini-template (as a small block under the table):
Inventory proof
- Components: ____ (screenshot link)
- Tokens/Variables: ____ (screenshot link)
- Measurement method (if any): ____ (tool/source + timeframe)

=====================================
DELIVERABLES (must produce)
=====================================
- One full desktop page frame (1440w) with all sections
- Reusable components: SectionHeader, Chip, CTA Row, EvidenceCard, TwoColumnBox
- EN/DE toggle concept + text variants
- Ensure layout does not break with longer German text