# Portfolio

## Overview
This portfolio was intentionally built as a **static site** to keep the stack lean and the delivery fast. Rather than starting from scratch, I chose **Astro** for its performance-first approach and **OpenAI Codex** to accelerate boilerplate and content creation. The result was a clean, production-ready site delivered in **a few hours**, proving that this decision was effective and pragmatic.

## Key Decisions
- **Static architecture:** no server-side complexity, faster builds, easier hosting.
- **Astro framework:** minimal JS by default and excellent performance for content-driven pages.
- **OpenAI Codex assistance:** sped up repetitive tasks and helped deliver the first version quickly.
- **Rapid delivery:** the entire portfolio was assembled in a few hours, validating the choice to keep the stack lightweight.

## Main Tools
![Astro](https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![OpenAI Codex](https://img.shields.io/badge/OpenAI_Codex-412991?style=for-the-badge&logo=openai&logoColor=white)

## Local Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

### Analytics consent
`npm run dev` shows the consent dialog on the first visit. Closing the dialog leaves analytics off. Use **Preferências de privacidade** in the footer to reopen it after a choice.

Production builds disable analytics by default. To preview the opt-in flow in a production build, run `PUBLIC_ANALYTICS_ENABLED=true npm run build`, then `npm run preview`. The Pages workflow accepts the same name as a GitHub Actions repository variable. A value of `false` disables measurement and the prompt in either mode.
