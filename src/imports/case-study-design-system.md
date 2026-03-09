You are designing a desktop-first case study landing page in Figma (Frame width: 1440px) for a Product Designer portfolio.

PRIMARY GOAL:
A hiring manager must understand the project in 30–40 seconds by scanning. Visual proof > long text. No invented metrics.

BILINGUAL REQUIREMENT (EN + DE):
- Add a language toggle in the top-right: EN / DE.
- EN must use the English copy below verbatim (no rewrites, no shortening, no expansion).
- DE must be a natural professional German translation of the same EN text (translate only; do not add new claims, metrics, or extra sentences).
- Layout must tolerate 25–30% longer German text:
  use Auto Layout, avoid fixed-height text boxes, allow chips/buttons to grow or wrap.

PROJECT CONTEXT (do not show as a paragraph; use chips + Appendix):
- Multi-brand design system spanning three products: Nebulox, Nikpardakht, Hi.Exchange.
- Role: Visual Designer (Brand Identity) + Design Chapter Lead Assistant.
- Platforms: Web + Android.
- Complexity: 4+ brands, RTL/LTR, Accessibility.

CANVAS LAYOUT RULES:
- Content container max width: 1120–1200px.
- Sections separated by 64–96px vertical spacing.
- Use strong H2 hierarchy (“layer-cake” scannability).
- Avoid dense paragraphs: bullets + short callouts only.
- Ensure readable contrast (portfolio must not violate accessibility claim).
- Provide reusable components:
  SectionHeader, Chip, CTA_Row, TwoColumnBox, EvidenceCard, Subhead.

MANDATORY SECTION ORDER (use these exact titles):
Hero
Problem & Constraints
Approach & Key Decisions
Key Evidence
Outcomes
Learnings & Next Steps
Appendix

========================================================
SECTION-BY-SECTION PLACEMENT (exactly what goes where)
========================================================

1) HERO  (Above the fold; everything here should fit without scrolling)
Layout: left-aligned column.

1.1 H1 Title (top-left, largest text):
EN: Building a Multi-Brand Design System at Scale
DE: translate

1.2 Hero Subtitle (one paragraph under H1):
Use this exact EN copy:
EN: As a Visual Designer and Design Chapter Lead Assistant, I helped establish brand foundations and a shared component system to reduce UI drift across 3 products (Web + Android).
DE: translate

1.3 Chips Row (single row under subtitle; can wrap on smaller widths):
Use this exact EN copy (as chips, not a paragraph):
EN chips:
- Role: Visual Designer (Brand Identity)
- Design Chapter Lead Assistant
- Scope: 3 products
- Platforms: Web + Android
- Complexity: 4+ brands
- RTL/LTR
- Accessibility
DE: translate each chip label naturally (keep meaning)

1.4 “At a Glance” block (a card/box under chips)
Title inside the card:
EN: At a Glance
DE: translate
Bullets (EN verbatim, 4 bullets):
• Unified UI patterns across three products into a shared system
• Tokenized foundations to support multiple brand identities and theming
• Standardized component states/variants for Web + Android conventions
• Improved design↔engineering alignment via documentation and handoff conventions
DE: translate bullets

1.5 CTA Row (directly under “At a Glance”, aligned left)
CTA behavior: anchor links to sections below.
Buttons/links (labels exactly; do not rename):
Primary button: See Key Evidence → scroll to section “Key Evidence” (anchor id #key-evidence)
Secondary button: Jump to Outcomes → scroll to section “Outcomes” (anchor id #outcomes)
Tertiary text link: Open Figma Hub (Optional) → scroll to section “Appendix” (anchor id #appendix)
DE: translate labels naturally but keep them short.

--------------------------------------------------------

2) PROBLEM & CONSTRAINTS
Section title (H2):
EN: Problem & Constraints
DE: translate

2.1 TwoColumnBox (two cards side by side)

Left card title:
EN: Problems (Before)
DE: translate
Left card bullets (EN verbatim):
• Visual inconsistencies across products & platforms
• Repeated design decisions slowing delivery
• No shared language between design & engineering
DE: translate

Right card title:
EN: Constraints & Requirements
DE: translate
Right card bullets (EN verbatim):
• Must support 4+ brands with distinct identities
• Android & Web with native platform conventions
• RTL/LTR languages, accessibility compliance
DE: translate

2.2 One-line callout under the two cards (“Why it mattered” line):
EN: This lack of standards increased rework and made cross-team collaboration harder.
DE: translate

--------------------------------------------------------

3) APPROACH & KEY DECISIONS
Section title (H2):
EN: Approach & Key Decisions
DE: translate

3.1 Subhead (H3):
EN: Approach (5 steps)
DE: translate

3.2 Horizontal Stepper (5 steps, each step has a short line under the step label)
Step labels:
EN: Audit / Foundations / Tokens / Components / Recipes + Governance
DE: translate
Step descriptions (EN verbatim; place under each step label):
Audit: inventory UI patterns across products and capture inconsistencies
Foundations: define typography, color, spacing, and accessibility rules
Tokens: create semantic tokens and modes for brand/theming contexts
Components: standardize components with states/variants and platform notes
Recipes + Governance: document composable patterns and update workflow
DE: translate

3.3 Subhead (H3):
EN: Key Decisions (what we standardized and why)
DE: translate

3.4 Decision bullets (EN verbatim, 3 bullets):
• Used semantic tokens to keep components stable while brands/theme values change
• Defined a component tiering model (primitives → components → recipes) to reduce one-offs
• Documented Web vs Android interaction states and conventions for consistent implementation
DE: translate

3.5 Small side visual placeholder (place to the right of this section or under it)
Label it:
EN: Token tiers diagram (base → semantic → component)
DE: translate
(Do not invent the diagram; use a placeholder frame.)

--------------------------------------------------------

4) KEY EVIDENCE  (anchor id #key-evidence)
Section title (H2):
EN: Key Evidence
DE: translate

Layout: EvidenceCard grid (2–3 per row on desktop).
Each EvidenceCard must include:
- Image placeholder (large)
- Card title (short)
- Caption (1–2 sentences; EN verbatim from below)
- Subtle “click to zoom” affordance (icon/label)

Create exactly 5 EvidenceCards in this order:

Card 1 title:
EN: Audit Snapshot (Before)
DE: translate
Caption EN verbatim:
A quick inventory of common UI patterns showed inconsistent spacing, typography, and component behavior across products—making reuse and handoff unreliable.
DE: translate

Card 2 title:
EN: Token Architecture & Modes
DE: translate
Caption EN verbatim:
Semantic tokens + modes enabled multi-brand theming in one system—changing brand values without rewriting component definitions.
DE: translate

Card 3 title:
EN: Component Anatomy (States & Variants)
DE: translate
Caption EN verbatim:
A single component definition captures states and variants consistently (e.g., enabled/disabled/error), aligning with platform interaction guidance.
DE: translate

Card 4 title:
EN: Recipe Example (Composable Pattern)
DE: translate
Caption EN verbatim:
Recipes package repeatable patterns beyond single components (forms, headers, sections), accelerating page composition while staying on-system.
DE: translate

Card 5 title:
EN: Before/After Consistency Across Products
DE: translate
Caption EN verbatim:
After standardization, comparable screens share spacing, type scale, and interaction patterns—reducing visual drift across products and brands.
DE: translate

--------------------------------------------------------

5) OUTCOMES  (anchor id #outcomes)
Section title (H2):
EN: Outcomes
DE: translate

Add 3 subheads (H3) in this order:
EN: Results (what changed)
EN: Coverage (what shipped)
EN: Adoption (how it spread)
DE: translate all three

Under the subheads, place a single bullet list (EN verbatim, 4 bullets):
• More consistent UI across three products and multiple brands
• Faster reuse through standardized components and recipes
• Clearer design↔engineering alignment using shared naming, docs, and Dev Mode inspection
• Stronger baseline for RTL/LTR and accessibility-aware UI decisions
DE: translate

IMPORTANT:
- Do NOT add percentages (e.g., “40% faster”).
- If you display component/token counts, label them “Inventory-backed” and link to Appendix inventory proof placeholders.

--------------------------------------------------------

6) LEARNINGS & NEXT STEPS
Section title (H2):
EN: Learnings & Next Steps
DE: translate

Add 3 subheads (H3) in this order:
EN: What worked
EN: What I’d improve
EN: Next milestones
DE: translate

Place one bullet list under these subheads (EN verbatim, 3 bullets):
• Multi-brand scaling works best when tokens express intent (semantic) rather than raw values
• Documentation and examples drive adoption more than “perfect” component completeness
• Governance is necessary early—otherwise inconsistency returns through one-off additions
DE: translate

--------------------------------------------------------

7) APPENDIX  (anchor id #appendix)
Section title (H2):
EN: Appendix
DE: translate

Add these subheads (H3) in this order:
EN: Figma Hub (by product)
EN: Inventory snapshots (components/tokens)
EN: Measurement notes (if any)
DE: translate

7.1 Figma Hub table (clean, “boring and structured”)
Columns (EN; translate to DE):
Product | Comps / UI files | Recipes library | Brand guidelines | Inventory snapshot | Notes

Rows:
Row Nebulox:
Comps/UI:
https://www.figma.com/design/qS96MfV13I9qmDrt7aRIX6/Parsa---Nebulox-Comps
Recipes:
https://www.figma.com/design/38f7t7oi0qxA5Mm2yEo4as/Parsa---Nebulox-Recipes-Library
Brand:
https://www.figma.com/design/avMXuVgeLaDqRYu56XiCHj/Parsa---Nebulox-Brand-Guidelines
Inventory snapshot:
TBD: add component/token count screenshot
Notes:
Links provided; ensure access permissions for reviewers

Row Nikpardakht:
Comps/UI: TBD (add link)
Recipes: TBD
Brand: TBD
Inventory snapshot: TBD
Notes: Add one example screen + one shared component page

Row Hi.Exchange:
Comps/UI: TBD (add link)
Recipes: TBD
Brand: TBD
Inventory snapshot: TBD
Notes: Add one RTL/LTR example if applicable

7.2 Inventory proof mini-block under the table (EN verbatim; translate to DE):
EN:
Inventory proof
- Components: ____ (screenshot link)
- Tokens/Variables: ____ (screenshot link)
- Measurement method (if any): ____ (tool/source + timeframe)

DE: translate

FINAL DELIVERABLES:
- One 1440px desktop page frame containing all sections above in order
- Reusable components: SectionHeader, Chip, CTA_Row, TwoColumnBox, EvidenceCard
- EN/DE toggle concept + two text variants (EN uses the copy verbatim; DE is translation only)
- Layout must not break when switching to German
- Do not add any additional sections or copy beyond what is provided above

