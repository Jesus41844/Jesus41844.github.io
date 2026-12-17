---
id: vision
locale: en
order: 7
featured: true
title: Vision
tagline: A personal assistant on Telegram
problem: >-
  Moodle deadlines, biweekly expenses, reminders and project to-dos lived in
  five different places. Writing something down cost more than forgetting it,
  and what got forgotten was exactly what mattered.
highlights:
  - "I send it text, a voice note or a photo and it sorts it out: task, exam, expense, income, reminder or routine. One message can carry several things at once."
  - "The AI returns structured output validated with zod. If Gemini fails it tries other models through OpenRouter, and if everything fails it keeps the message and retries on its own."
  - It pulls assignments from the university's Moodle with reminders 24 h and 2 h before, plus new grades. The password is stored encrypted with AES-256-GCM and the chat message where I typed it gets deleted.
  - Two-way sync with my Obsidian vault on GitHub and with Google Calendar.
  - "Biweekly finances: per-category budget, alerts at 80 and 100 %, recurring payments and bank reconciliation."
  - Runs on its own on Vercel, without depending on my PC. It has a web view with calendar, schedule and finances, and it feeds the iPad dashboard.
status: Used daily · single-user bot
stack:
  - TypeScript
  - Next.js
  - grammY
  - Gemini
  - Turso
  - Drizzle
  - QStash
  - Vitest
image: /projects/vision.png
imageCaption: Vision's private website, with tasks and pay-period figures blurred
footnote: >-
  The repository is private and the bot only answers my own Telegram account.
---
