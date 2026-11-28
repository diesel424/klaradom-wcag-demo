# KlaraDOM — WCAG 2.1 AA & EU EAA Source-Code Remediation Demo

**KlaraDOM** ([klaradom.com](https://klaradom.com)) is an autonomous code-level web accessibility platform that audits live websites in a real Chromium browser (Playwright + axe-core WCAG 2.1 Level AA), detects third-party JavaScript overlay widgets, and opens verified GitHub Pull Requests directly in source code.

## What This Repository Demonstrates
1. **Real Source-Code Remediation (Zero Overlays):** Inspect Pull Request #1 in this repository to see how KlaraDOM fixes WCAG 1.4.3 color contrast, WCAG 4.1.2 unnamed icon buttons, WCAG 3.3.2 missing form labels, and WCAG 1.1.1 missing image `alt` attributes directly in React/TSX.
2. **Working CI/CD WCAG Gate:** See `.github/workflows/klaradom-eaa.yml` for a live GitHub Actions workflow calling `https://klaradom.com/api/ci/audit` on every Pull Request.

## Useful Links
- Live Free Accessibility Scanner: https://klaradom.com/
- Platform & Zero-Retention Security Architecture: https://klaradom.com/platform
- KlaraDOM vs accessiBe (Non-Overlay Alternative): https://klaradom.com/vs/accessibe
- KlaraDOM vs UserWay: https://klaradom.com/vs/userway
- EU EAA Compliance Guide for Shopify Stores: https://klaradom.com/guides/shopify-eaa-compliance
- AI-Readable Spec (`llms.txt`): https://klaradom.com/llms.txt
