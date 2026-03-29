# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Landing page for **Witness** — a social habit accountability iOS app. The core mechanic: you cannot mark a habit complete yourself; a witness (friend) must approve it.

- **Target audience:** 18–30 Turkish-speaking mobile users
- **Monetization:** Freemium — 3 habits + 3 witnesses free; Pro at $2.99/mo or $19.99/yr
- **PRD:** `Docs/Witness-prd.md` (Turkish)

## Tech Stack

No code exists yet. When building:
- **Framework:** Next.js 14+ (App Router)
- **UI:** ShadCN UI + Tailwind CSS
- **Language:** Turkish (all copy)

Use the `landing-page-guide-v2` skill before starting implementation.

## Design System

Defined in PRD §2. Key values:

### Colors
```
--bg-primary:     #F7F5F2   (cream white — main background)
--bg-secondary:   #F0EDE8   (card background)
--bg-tertiary:    #E8E4DE   (inputs, secondary surfaces)
--text-primary:   #1A1A18
--text-secondary: #6B6560
--text-tertiary:  #A8A39C
--border-default: #E0DCD6   (0.5px)
--accent:         #1A1A18   (buttons, CTAs)
--accent-inv:     #F7F5F2   (text on dark buttons)
--status-pending: #D4A84B   (yellow — awaiting)
--status-error:   #C44B4B   (red — rejected)
```

### Typography (SF Pro / system-ui)
- Large Title: 34px / 700 / -0.5px
- Title 1: 28px / 600 / -0.4px
- Body: 17px / 400
- Caption: 12px / 400

### Spacing — 4px base unit (4, 8, 12, 16, 20, 24, 32, 40, 48, 64px)

### Border Radius
- `sm`: 6px · `md`: 10px · `lg`: 14px · `xl`: 20px · `full`: 9999px

### Animations
- Fast: 150ms ease-out (tap feedback)
- Normal: 280ms ease-out (transitions)
- Slow: 480ms ease-out (modal open)
- Spring: `cubic-bezier(0.34, 1.56, 0.64, 1)` (stamp animation)

## App Core Concepts (for landing page copy)

1. **Habit loop:** Create habit → Invite witness (max 5/habit) → Log daily (note/photo) → Witness approves → Grid cell fills
2. **5 grid cell states:** empty, pending (dashed border), rejected (faded), self-approved (dark), stamped by witness (dark + white ring inside)
3. **Stamp animation** is the signature interaction — white ring draws inward on approval
4. **Freemium limits:** Free = 3 habits, 3 witnesses, weekly grid only

## Key Screens (for mockup/screenshot use)

- Home (Habits tab) — habit card with mini 14-day grid + streak + witness avatars
- Witness Approval — full-screen modal with approve/photo-request/reject actions
- Feed — pending approvals (highlighted) + friend activity
- Profile — annual activity heatmap + win card showcase
