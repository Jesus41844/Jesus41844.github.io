---
id: horarios-greb
locale: en
order: 2
title: Schedules
tagline: When is everyone free?
problem: >-
  Finding a time that works for a group of more than twenty people means
  cross-referencing all those class schedules, most of them in PDF. Nobody did it, so meetings
  ended up agreed blindly and half the group never showed up.
highlights:
  - "Each member uploads their schedule as a PDF or a screenshot, and the app answers the only question that really matters: which slot has everyone free at the same time."
  - Optical character recognition runs in the browser, so a schedule screenshot never leaves the device.
  - Blocks separated by less than five minutes get merged.
  - Each group's data stays isolated from the others even when they share an installation, so it works for any group, not just one.
status: Private demo, only for UTP student groups · 67 tests
stack:
  - Python
  - FastAPI
  - pdfplumber
  - JavaScript
  - pytest
image: /projects/horarios.png
repo: https://github.com/Jesus41844/Horarios_GREB
demo: https://horarios-greb.vercel.app
footnote: >-
  The repository and the demo carry the name GREB because it was the first
  group where it was used. The app does not depend on it: every group's data is kept
  separate.
---
