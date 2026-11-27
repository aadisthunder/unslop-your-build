---
name: unslop-your-build
description: >
  Pauses and blocks AI coding agents from generating the visual clichés that
  instantly reveal AI authorship in software, SaaS, web, and mobile UIs.
  Activate when building or reviewing any user-facing interface.
---

# unslop-your-build

**Announce at start:** "I'm using the unslop-your-build skill. I will not generate AI visual tells."

---

## What This Skill Does

AI coding agents converge on the same visual patterns because they sample from the statistical median of their training data (Dribbble trends, Tailwind templates, and tutorial repos). The result is competent but instantly recognizable "AI slop."

`unslop-your-build` acts as a **slop-blocking guardrail**: it pauses and blocks those default habits **before** you write a single line of UI code.

> **Pairs with Frontend Design Skills:** This skill tells you **what NOT to build**. Pair it alongside positive frontend design skills (such as **`impeccable`**, **`frontend-design`**, or **`ui-ux-pro-max`**) that guide layout craft, color theory, and typography.

---

## 🚫 9 Forbidden Anti-Patterns (NEVER Generate These)

### 1. Cardocalypse (Uniform Icon Card Grids)
- **The Tell:** 3, 4, or 6 identical cards in a rigid grid. Each with `rounded-2xl`, top-left icon in a colored box, bold title, and 2 lines of muted gray copy.
- **NEVER:** Stack feature points as identical cards with uniform size and weight.
- **INSTEAD:** Use asymmetric bento grids (primary feature spans wider), alternating editorial rows, or data-dense lists.

### 2. Purple Gradient Syndrome (Indigo-to-Cyan)
- **The Tell:** Diagonal gradients like `from-indigo-500 to-cyan-400` or `from-purple-600 to-blue-500` across hero sections, text, or buttons.
- **NEVER:** Use purple, violet, or indigo gradients as defaults.
- **INSTEAD:** Solid neutral surfaces (slate, stone, zinc) + one intentional accent (emerald, amber, terracotta).

### 3. Lazy Glassmorphism
- **The Tell:** `backdrop-blur-md` panels with `bg-white/10` and thin white borders floating over gradients.
- **NEVER:** Use translucent frosted panels as default surfaces.
- **INSTEAD:** Solid surfaces with crisp, high-contrast borders and subtle shadows.

### 4. Neon Glow Borders & Floating Orbs
- **The Tell:** Colored box shadows (`shadow-[0_0_20px_rgba(...)]`) and decorative `blur-3xl` colored blob divs positioned absolutely.
- **NEVER:** Add glow borders or background blob divs for decoration.
- **INSTEAD:** Use whitespace. Keep focus rings strictly for accessibility (`focus-visible:ring-2`).

### 5. Hover-on-Everything Bounce
- **The Tell:** Applying `hover:-translate-y-2 transition-transform` or `hover:scale-105` uniformly across every card and button.
- **NEVER:** Add arbitrary hover lifts to static content.
- **INSTEAD:** Use `transition-colors` for subtle background shifts. Reserve movement exclusively for primary actions.

### 6. Inter Font Monoculture
- **The Tell:** Default `font-sans` used at every size with no weight, tracking, or stylistic differentiation.
- **NEVER:** Ship a UI where headings, body, and labels share the same typeface and weight rhythm.
- **INSTEAD:** Establish visible hierarchy using scale, weight contrast, and tight tracking (`tracking-tight`) for display headers.

### 7. Vague SaaS Filler Copy & Fake Metrics
- **The Tell:** "Elevate your workflow", "Build the future of X", and fabricated metrics like "10,000+ happy teams" or "99.9% uptime".
- **NEVER:** Generate generic marketing slogans or invent metrics.
- **INSTEAD:** Label all unprovided text with explicit placeholders: `[PLACEHOLDER: Specific product tagline]`.

### 8. Dark Mode Default + Neon Accents
- **The Tell:** Defaulting to `bg-zinc-950` with neon purple buttons when no dark mode was requested.
- **NEVER:** Default to dark themes or neon colors without explicit user request.
- **INSTEAD:** Default to crisp light mode. Use the brand's palette or clean neutrals.

### 9. Hero Eyebrow Pill Badges
- **The Tell:** A small tinted `rounded-full` pill badge floating directly above the hero `<h1>` (e.g., `Public Beta · Version 2.0`, `✨ AI-Powered`, `Now in Beta` inside `rounded-full border bg-emerald-50` or `bg-violet-500/10`, often with a pulsing dot or `·` separator).
- **NEVER:** Prefix hero headlines with decorative tinted pill badges or announcement tags inside `rounded-full` pill containers.
- **INSTEAD:** Lead directly with strong display typography (`<h1>`), or use a plain, unboxed uppercase kicker line if context is genuinely needed. Functional status chips inside data tables or app UIs are still allowed.

---

## 🏛️ Real-World Reference Benchmarks

Before writing any UI, ground your layout in a proven human product:

| Reference | Core Style | Why It Works |
| :--- | :--- | :--- |
| **Stripe** | Editorial, high-contrast, clean typography | Left-aligned heroes, alternating feature sections, zero decorative noise |
| **Linear** | Disciplined dark mode, minimal, high-density | Every element earns its place; no random gradients or blur filters |
| **Vercel** | Monochrome, whitespace-driven, one accent | Typography-first, surgical contrast, clear action buttons |
| **Basecamp** | Warm, text-forward, human copy | Real words over decoration, honest layouts, zero card grids |
| **Notion** | Information-dense, functional, neutral | Lists and tables over cards; hierarchy through typography and spacing |
| **GitHub** | Utilitarian, reliable, semantic | Meaningful color choices, dense scannable data, accessible focus states |

---

## 🛡️ Pre-Flight Self-Check Gate

Before completing any UI task, run this checklist:

```
[ ] No purple/indigo/violet gradients?
[ ] No 3+ identical icon-and-text cards in a uniform grid?
[ ] No backdrop-blur frosted panels?
[ ] No decorative blur-3xl orbs or blobs?
[ ] No uniform hover:-translate-y on all cards?
[ ] Visible typographic hierarchy with tracking-tight headings?
[ ] No fabricated metrics or generic SaaS slogans?
[ ] Light mode by default (unless dark was requested)?
[ ] No tinted rounded-full eyebrow pill badge above the hero headline?
```

**All passed? The UI is cleared to ship.**
