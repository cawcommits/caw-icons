# .agent — Zone Tourism Agent Context

Is folder ko **koi bhi UI / copy / design change se pehle** parho. Yahan Zone Tourism ki asli brand identity aur kaam karne ke rules hain. Har improvement (hero, sections, components) in rules ke andar rehni chahiye.

## Reading order
1. `rules/git-workflow.md` — strict git/branch rules (`dev_wahab` only, no write commands)
2. `rules/brand-guardrails.md` — brand do/don't checklist (hamesha follow karo)
3. `rules/dependencies.md` — **naye packages nahi**, pehle Tailwind + custom
4. `rules/tailwind.md` — Tailwind rules (tokens, mobile-first, no `@apply`)
5. `skills/tailwindcss/SKILL.md` — Tailwind ka workflow + brand recipes (button, glass pill, hero frame, carousel)
6. `brand/tokens.css` — colors, fonts, radius ke exact values
7. `brand/BRAND.md` — poori brand identity (reference)
8. `context/design-direction.md` — modern/minimal visual direction (brand identity isse upar hai)
9. `context/current-state.md` — web app ka abhi ka status + improvement areas

## Structure
```
.agent/
├─ README.md
├─ brand/        BRAND.md, tokens.css
├─ context/      current-state.md
├─ rules/        brand-guardrails.md, dependencies.md, tailwind.md
└─ skills/
   └─ tailwindcss/SKILL.md
```

## One-line summary
Zone Tourism LLC (Dubai, IATA accredited) = **Quiet Luxury Concierge + Consular Precision**. Primary `#01ACED`, navy `#0F354A`, Instrument Sans, tagline *"Every journey, arranged with quiet precision."* Styling = Tailwind-first, minimal dependencies.

## Rule of thumb
- Brand doc se takrao ho to **brand doc jeetta hai**.
- Naya package chahiye ya brand ke bahar jaana lage → **pehle user se poochho**.
