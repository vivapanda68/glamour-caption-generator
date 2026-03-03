# Caption Generator — Build Instructions

## What to Build
A Next.js web app that generates Instagram captions + hashtags for Glamour Nail Lounge.

## Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- NO database needed — localStorage for history

## Design
- Dark luxury theme (black/gold/white accents)
- Background: #0a0a0b (or similar dark)
- Accent: gold (#C4A35A) for luxury feel
- Clean, minimal, elegant — matches the salon brand
- Mobile-first (manager uses phone)

## Features

### 1. Caption Generator Form
- **Artist Name**: Text input (with autocomplete from saved artists)
- **Location**: Dropdown — Richmond Hill, Aurora, Newmarket
- **Service Type**: Dropdown — Shellac, Acrylic, UV Gel, Bio Gel, Solar Gel, Nail Art, Pedicure, Lash Extensions, Lash Lift, Head Spa, Combo
- **Style Notes**: Optional textarea — "pink ombre", "French tips", "floral design", etc.
- **Mood**: Optional — Elegant, Fun, Seasonal, Minimal

### 2. Generated Output
Generate 3 caption variations:
- **Classic**: Clean, professional
- **Engaging**: More personality, question or CTA
- **Minimal**: Short and punchy

Each caption includes:
- Opening line (hook)
- Body (1-2 sentences about the work)
- Artist credit: "Nails by [Artist]"
- Location: "📍 [Location]"
- CTA: "Book your appointment — link in bio 💅"

### 3. Hashtag Section
Auto-generated based on service type + location:
- 5-7 primary brand hashtags (always)
- 2-3 location hashtags (based on selected location)
- 3-5 service hashtags (based on service type)
- 2-3 trending (rotating)
- Total: 12-18 hashtags
- Copy button for hashtags separately

### 4. Copy Buttons
- Copy full caption (with hashtags)
- Copy caption only
- Copy hashtags only
- Visual feedback on copy (toast or checkmark)

### 5. History
- Save last 20 generated captions to localStorage
- Show in a sidebar or separate tab
- Click to re-use/edit

### 6. Saved Artists
- Remember artist names in localStorage
- Show as suggestions when typing
- Add/remove from a small settings area

## Hashtag Database

### Primary (always):
glamournaillounge, wherenailsmeetglamour, luxurynails, gtanails, nailsalon, nailart, nailsofinstagram

### By Location:
Richmond Hill: richmondhill, richmondhillnails, richmondhhillbeauty, yorkregion
Aurora: auroraontario, auroranails, aurorabeauty
Newmarket: newmarketontario, newmarketnails, newmarketbeauty

### By Service:
Shellac: shellacnails, shellacmanicure, longlastingnails
Acrylic: acrylicnails, acrylicset, nailextensions
UV Gel: gelnails, gelnailart, uvgel
Bio Gel: biogelnails, biogel, naturalnails
Solar Gel: solargel, solargelnails
Nail Art: naildesign, nailartist, handpaintednails, nailinspo
Pedicure: pedicure, luxurypedicure, feettreat, toenails
Lash Extensions: lashextensions, classiclashes, volumelashes
Lash Lift: lashlift, lashlifttint, naturallashes
Head Spa: headspa, scalpmassage, selfcare, relaxation

### Trending (rotate randomly, pick 2-3):
nailsoftheday, nailtech, nailsonfleek, manimonday, nailtrends, nailaddict, nailstagram, nailpro, prettynails, nailgoals

## Caption Generation Logic
Don't use AI APIs — use template-based generation with randomization:

```typescript
// Example template system
const hooks = {
  elegant: ["Elegance at your fingertips ✨", "Pure perfection 🤍", "Luxury in every detail ✨"],
  fun: ["Ready to turn heads? 💅", "New nails, who dis? ✨", "Weekend-ready ✨"],
  seasonal: ["Spring vibes on your tips 🌸", "Summer glow ☀️", "Holiday sparkle ✨"],
  minimal: ["✨", "Perfection.", "Details matter."]
}

const bodies = {
  Shellac: ["Flawless shellac set", "Long-lasting shellac perfection", "Classic shellac beauty"],
  Acrylic: ["Stunning acrylic set", "Custom acrylic design", "Acrylic artistry"],
  // ... etc
}

// Combine: hook + body with style notes + artist credit + location + CTA
```

## File Structure
```
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    caption-form.tsx
    caption-output.tsx
    hashtag-display.tsx
    history-panel.tsx
  lib/
    caption-generator.ts  (template logic)
    hashtags.ts           (hashtag database)
    storage.ts            (localStorage helpers)
    types.ts
```

## Setup
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
npx shadcn@latest init
npx shadcn@latest add button input select textarea label badge scroll-area tabs card toast
```

## When done
Run `npm run build` to verify it compiles clean.
Then run: openclaw system event --text "Done: Glamour Nail caption generator built" --mode now
