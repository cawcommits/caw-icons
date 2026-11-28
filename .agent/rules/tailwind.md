# Tailwind Rules — Zone Tourism

Styling ka default tool **Tailwind CSS** hai. Detail aur snippets ke liye `../skills/tailwindcss/SKILL.md` dekho.

## Core rules
1. **Utility-first**: styling `className` mein Tailwind utilities se. Alag `.css` file / inline `style={{}}` sirf tab jab Tailwind se possible na ho (dynamic values, clip-path, complex gradients, keyframes).
2. **Brand tokens, random values nahi**: colors `@theme` tokens se (`bg-primary`, `text-navy`). Arbitrary hex (`bg-[#01ACED]`) naye code mein tab tak nahi jab tak token na ho — pehle token banao (`globals.css` ke `@theme` mein), phir use karo. (Purane code mein jahan hai wahan bila wajah refactor mat karo.)
3. **Mobile-first**: base = mobile, phir `sm:` `md:` `lg:` `xl:`. Desktop-first (`max-*`) sirf zaroorat par.
4. **`@apply` avoid karo**. Repeating patterns ke liye React component banao. `@apply` sirf global base styles ya third-party markup ke liye.
5. **Dynamic classes string-concat se nahi**: `bg-${color}-500` kaam nahi karta (Tailwind scan nahi kar pata). Complete class names ka map/object use karo.
6. **Spacing/size Tailwind scale se** (`p-4`, `gap-6`, `h-12`). Arbitrary values (`h-[50px]`) sirf brand spec ke exact numbers ke liye (jaise header `h-[50px]`).
7. **Dark mode**: site mostly light hai; dark surfaces (footer, banners) explicitly alag classes se, `dark:` variant nahi use karna jab tak user na kahe.
8. **Accessibility**: `focus-visible:ring-2 ring-primary`, `motion-reduce:` variants animations par, sahi contrast (white text on photo = scrim zaroor).
9. **Class order** (readability): layout → box → typography → color → effects → states → responsive.
10. **Long className** (~12+ utilities) = component mein nikalo ya variants object banao.
11. **Mobile overflow guard**: grid/flex children par `min-w-0`, same-cell grid mein `grid-cols-[minmax(0,1fr)]`, chips/rows mobile par wrap ya apne andar scroll, page par horizontal overflow nahi.

## Tailwind version note
BRAND.md ke `@theme { --color-primary … }` se lagta hai project **Tailwind v4** (CSS-first config) par hai. Pehle `package.json` aur `globals.css` verify karo:
- v4: config `globals.css` ke `@theme` mein; `tailwind.config.js` nahi.
- v3 hota to config `tailwind.config.js` mein hoti. Dono mix mat karo.
- v4 renames: `shadow-sm→shadow-xs`, `shadow→shadow-sm`, `rounded-sm→rounded-xs`, `rounded→rounded-sm`, `outline-none→outline-hidden`, `ring→ring-3`.

## Kya nahi karna
- `tailwind.config` mein nayi plugins (`@tailwindcss/forms`, `typography` etc.) bina user se poochhe add karna.
- Brand ke bahar ke colors (purple/orange gradients) ya alag fonts.
- `!important` (`!` prefix) — sirf iOS 16px input guard jaisi existing cases mein.
