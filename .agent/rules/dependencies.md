# Dependencies Policy — Minimal Packages

**Default answer: koi naya package install nahi karna.** Pehle Tailwind CSS + custom React/CSS se solve karo.

## Already project mein hain (inhe reuse karo)
`next`, `react`, `tailwindcss`, `gsap` (+ScrollTrigger), `framer-motion`, `lucide-react`, `react-icons`, `cobe`, `next/font/google`.
> Naya kaam shuru karne se pehle `package.json` check karo — ye list purani ho sakti hai.

## Naya package add karne se pehle ye sawal
1. Kya ye Tailwind utilities + thora custom CSS/React se ban sakta hai? → to package nahi.
2. Kya existing library (gsap / framer-motion / lucide) already ye kar sakti hai? → to wohi use karo.
3. Kya ye 20–30 lines ke custom hook/component se ho sakta hai? → to khud likho.
4. Phir bhi zaroori hai? → **pehle user se poochho**, wajah aur bundle-size impact batao. Khud install mat karo.

## Khud banao (package ki jagah)
| Zaroorat | Approach |
| :--- | :--- |
| Button/Input/Badge/Card | `src/components/ui/` mein Tailwind + variants object (no `cva`, no `clsx` agar na ho) |
| Accordion, tabs, dropdown, modal | `useState` + Tailwind (`grid-rows-[0fr]→[1fr]` height animation), `<details>` jahan chale |
| Carousel / slider | CSS scroll-snap (`snap-x snap-mandatory overflow-x-auto`) |
| Skeleton / shimmer | existing `.skeleton-shimmer` |
| Tooltip / popover | absolute + `group-hover` / `peer` / `focus-within` |
| Icons | `lucide-react` (inline SVG sirf custom brand icons ke liye) |
| Class merging | chhota helper: `const cn = (...c) => c.filter(Boolean).join(" ")` |
| Scroll reveal | GSAP ScrollTrigger (existing) ya `IntersectionObserver` |

## Kabhi nahi
- Naya UI kit (MUI, Chakra, Ant, shadcn bulk-install, Bootstrap, DaisyUI).
- Naya animation library (GSAP aur Framer Motion pehle se hain — teesri nahi).
- Naya icon set (lucide + react-icons kaafi hain).
- CSS-in-JS / styled-components / SASS.
- Date, carousel, slider ya form ke liye heavy library jab native ya Tailwind se kaam chal sakta ho.
