// What the README says. Identity and links are the site's own
// (khaledsaeed.tech: lib/site.ts), copied here so
// the press runs without the site; README-only copy sits beside them with a
// pointer to where the site sets the same idea. House rules: sentence case,
// no em dashes, no emoji.

export const identity = {
  name: "Khaled Saeed",
  username: "KhaledSaeed18",
  role: "Full-stack engineer",
  location: "Lebanon",
  url: "https://khaledsaeed.tech",
  site: "khaledsaeed.tech",
  email: "contact@khaledsaeed.tech",
  booking: "https://cal.com/khaledsaeed",
  vcard: "https://khaledsaeed.tech/khaled-saeed.vcf",
  // components/home/hero.tsx
  headline: ["Khaled Saeed", "builds software that", "explains itself."],
  // .github/assets/readme-header.png
  focus: "interfaces / backends / developer tools",
  // the GitHub bio, corrected in proof in the README
  bio: "I tell computers what to do and sometimes they listen!",
}

// components/home/hero.tsx and lib/content/profile.ts, set for the README
export const about = {
  title: "I design and build products end to end.",
  paragraphs: [
    "Interfaces people enjoy using, backends that hold up in production, and the tooling in between. Some of it ships with a team, some of it stays private, and some of it I give away. All of it gets the same standard: clear behaviour, honest errors, and nothing left for the next person to guess.",
    "TypeScript is my common language across web, backend, mobile and desktop. When a tool belongs on my Mac, I write it in Swift; on Linux, in Rust. I am completing an M.S. in Computer Engineering at the Lebanese International University, and going deeper into AI and machine learning.",
  ],
}

// components/home/contact-sheet.tsx
export const contact = {
  title: "Say hello. I read everything.",
  lede: "Email is the fastest way to reach me. For anything that needs a conversation, book a call.",
}

// lib/site.ts socialLinks, plus the postcard's two actions, as a pane of
// stamps: each on a card stock with the other plate under its glyph
export const stamps = [
  { key: "email", label: "email", glyph: "mail", stock: "terracotta", plate: "teal", href: "mailto:contact@khaledsaeed.tech", title: "email / contact@khaledsaeed.tech", alt: "Email contact@khaledsaeed.tech" },
  { key: "call", label: "call", glyph: "calendar", stock: "teal", plate: "terracotta", href: "https://cal.com/khaledsaeed", title: "book a call / cal.com/khaledsaeed", alt: "Book a call on cal.com/khaledsaeed" },
  { key: "vcard", label: "vcard", glyph: "save", stock: "bone", plate: "teal", href: "https://khaledsaeed.tech/khaled-saeed.vcf", title: "save contact / vcard", alt: "Save my contact card (vCard)" },
  { key: "linkedin", label: "linkedin", glyph: "linkedin", stock: "stone", plate: "terracotta", href: "https://www.linkedin.com/in/khaled-s-saeed/", title: "linkedin / khaled-s-saeed", alt: "LinkedIn: khaled-s-saeed" },
  { key: "x", label: "x", glyph: "x", stock: "terracotta", plate: "teal", href: "https://x.com/KhaleddSaeed18", title: "x / @KhaleddSaeed18", alt: "X: @KhaleddSaeed18" },
  { key: "dev", label: "dev", glyph: "devto", stock: "teal", plate: "terracotta", href: "https://dev.to/khaledsaeed18", title: "dev / khaledsaeed18", alt: "DEV: khaledsaeed18" },
  { key: "instagram", label: "instagram", glyph: "instagram", stock: "bone", plate: "teal", href: "https://www.instagram.com/khaledd.saeed", title: "instagram / khaledd.saeed", alt: "Instagram: khaledd.saeed" },
  { key: "discord", label: "discord", glyph: "discord", stock: "stone", plate: "terracotta", href: "https://discord.com/users/1496301841774805004", title: "discord / khaledsaeed18", alt: "Discord: khaledsaeed18" },
  { key: "linktree", label: "linktree", glyph: "linktree", stock: "terracotta", plate: "teal", href: "https://linktr.ee/KhaledSaeed18", title: "linktree / KhaledSaeed18", alt: "Linktree: KhaledSaeed18" },
]

// The source's back room. The bytes
// spell the site's unlinked page, as its console puzzle does
// (components/console-proof.tsx).
export const secret = "/register"
