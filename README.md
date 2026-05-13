# Shiftly

**Your shift. Your life. Managed.**

---

## What We're Building

Shiftly is your own personal virtual assistant, designed to support shift workers in maintaining a healthier work-life balance and reducing the fatigue that comes with the territory of shift work. Starting with train drivers, Shiftly gives workers a smart, conversational assistant that lives inside WhatsApp — the app they already use every day.

Drivers deal with complex rotating rosters, last-minute weekly updates, and the constant risk of clashes between their base roster and weekly amendments. Shiftly eliminates the manual effort of tracking all of this by letting workers simply send a photo or screenshot of their roster and have it automatically sync to their personal calendar (iOS and Google).

Beyond calendar management, Shiftly acts as a personal virtual assistant — helping drivers track shift patterns, stay on top of upcoming shifts, manage their time outside of work, and ultimately feel more in control of their schedule so they can rest properly, plan ahead, and reduce the mental and physical fatigue that builds when shift life feels unmanageable.

---

## Target Market

- **Phase 1:** Train drivers
- **Phase 2:** Bus drivers, airline crew, NHS staff
- **Long-term:** All shift workers

---

## Strategy

### Positioning

> "Send a photo. We'll handle the rest."

Shiftly is positioned as the zero-effort roster manager for shift workers. No apps to learn, no manual data entry — just a WhatsApp chat. It meets workers where they already are and removes the admin burden that comes with complex rotating shift patterns.

---

### MVP — Minimum to Ship

The MVP validates the core value proposition:

- User sends a photo or screenshot of their **weekly roster** via WhatsApp
- Shiftly reads the roster and automatically populates the user's **personal calendar** (iOS or Google)
- Interaction is fully conversational via **WhatsApp**

This is the proof of concept. If people use this, they'll pay for what comes next.

---

### V1 — Minimum to Charge For

V1 builds on the MVP with the features that make Shiftly worth paying for:

| Feature | Description |
|---|---|
| **Base roster upload** | Upload a long-cycle base roster and select the required number of weeks from a dropdown — fully populate the personal calendar for any roster length |
| **Weekly roster override** | Every Thursday when the weekly roster drops, send a screenshot and Shiftly automatically overrides the base roster for the upcoming week — the weekly roster always takes precedence |
| **Roster deciphering** | Shiftly reads a new base roster and categorises every shift into earlies, lates, nights, and rest days — clearly laid out so there's no guesswork |
| **Annual leave management** | Tell Shiftly about approved annual leave blocks via chat or voice note and it replaces the scheduled line of work in the calendar accordingly |
| **Rest day work** | Log when a driver picks up work on a rest day — tracked conversationally and reflected in the calendar |
| **Shift swaps** | Once the roster department confirms a swap, tell Shiftly via chat or voice note and it updates the calendar automatically — no manual re-entry needed |
| **Voice note input** | Drivers can send a voice note to update Shiftly — no need to type, just speak |
| **Smart shift notifications** | Context-aware reminders based on shift start time — early starts trigger a notification the night before, later starts notify on the morning of the shift |
| **Colour coded calendar** | Choose from a pre-set colour scheme or set custom colours for each shift type (earlies, lates, nights, rest days) via WhatsApp — fully personalised |
| **Personal calendar events** | Add non-work events (appointments, family plans, etc.) to the personal calendar via WhatsApp conversation |
| **Shift countdown** | Ask "how long until my next shift?" and get an instant answer via WhatsApp |
| **Shift pattern tracking** | Keep a running log of nights, earlies, and lates — queryable by conversation |
| **Shift preference matching** | Shiftly learns which shift types you prefer and identifies other drivers with complementary preferences — surfacing potential mutual swaps where both drivers benefit |
| **Lifestyle assistant** | Broader conversational support around rest, routines, and time off around shift patterns |
| **Sports and events awareness** | Tell Shiftly your favourite team or sport and it will highlight upcoming fixtures, flag which match days clash with shifts, and give a clear breakdown of what you can and can't attend — covering football, rugby, cricket, F1, and more |

---

## Product Roadmap

---

### V1 — Ship & Validate

**Goal:** Get the core product in front of real train drivers and prove it solves the problem.

#### MVP — Minimum to Ship (Free Tier)

The single thing that proves Shiftly is worth existing:

- Driver sends a photo or screenshot of their **weekly roster** via WhatsApp
- Shiftly reads it and syncs to their **personal calendar** (iOS or Google)
- Fully conversational — no app to download, no account to set up beyond WhatsApp

If drivers use this consistently, the upgrade sells itself.

#### Minimum to Charge For (Pro — £4.99/month)

The features that make Shiftly part of a driver's daily routine:

- **Base roster upload** — select the required number of weeks from a dropdown, load the roster once, full calendar populated
- **Weekly roster override** — Thursday screenshot automatically replaces the base roster for the week ahead
- **Roster deciphering** — new base roster broken down into earlies, lates, nights, and rest days at a glance
- **Annual leave management** — tell Shiftly about leave and it replaces the scheduled line of work
- **Rest day work** — log rest day pickups conversationally
- **Shift swaps** — once the roster department confirms a swap, tell Shiftly via chat or voice note and it updates your calendar
- **Voice note input** — speak the update, no typing required
- **Smart notifications** — early starts trigger a reminder the night before; later starts notify on the morning
- **Colour coded calendar** — choose from a pre-set colour scheme or set custom colours for each shift type via WhatsApp
- **Personal calendar events** — add non-work events via WhatsApp conversation
- **Sports and events awareness** — set your favourite team or sport and Shiftly highlights upcoming fixtures, flags clashes with shifts, and gives a full breakdown of match days against your schedule
- **Shift preference matching** — Shiftly learns your preferred shift types over time and identifies drivers with complementary preferences, encouraging mutual swaps that work for both sides

---

### V2 — Referrals & Word of Mouth

**Goal:** Make existing drivers the growth engine. Shift workers talk — depots, rest rooms, group chats. V2 turns that into structured referrals.

#### What Needs to Be True First

Drivers will only refer Shiftly if it has already saved them real time and stress. V1 must be solid before V2 has any chance of working.

#### Referral Mechanic

- **Refer a driver, both get a month free** — simple, shareable via WhatsApp in one message
- Referral tracked via a unique link or code shared in the Shiftly chat
- No app needed — the referral journey stays inside WhatsApp

#### Features That Drive Organic Referrals

| Feature | Why it spreads |
|---|---|
| **Family calendar sharing** | Partners and families get view-only access to a driver's calendar so they can plan family life around the roster — they become advocates too |
| **Depot community** | Drivers at the same depot can optionally see who else is on Shiftly — social proof at the workplace |
| **Shareable shift summaries** | Driver asks "what am I working this month?" and gets a clean summary they can forward to family |

#### What Success Looks Like

Each paying driver refers at least one other. At that rate, growth becomes self-sustaining without paid acquisition.

---

### V3 — Scale to 500+ Users

**Goal:** Move from a product individual drivers find to one that depots, unions, and train companies push to their workforce.

#### Infrastructure

- **Automated onboarding** — fully self-serve, no manual setup or support needed to get a new driver live
- **Payment infrastructure** — Stripe subscriptions, automated billing, failed payment handling
- **WhatsApp capacity** — ensure the backend handles concurrent conversations across hundreds of active users without delay
- **Automated swap confirmation** — Shiftly connects to the driver's work email, reads roster department swap confirmations automatically, updates the calendar, and notifies the driver — no manual input required
- **Support at scale** — FAQ bot within Shiftly itself handles common queries; human escalation only for edge cases

#### B2B & Partnerships

| Channel | Opportunity |
|---|---|
| **Train Operating Companies (TOCs)** | Offer Shiftly as a staff benefit — company pays per driver, removes individual subscription friction entirely |
| **Union partnerships (ASLEF, RMT)** | Unions are trusted by drivers — a union endorsement is more powerful than any ad |
| **Depot-level rollout** | One depot manager champion triggers adoption across an entire workforce |

#### Expanded Market

- **Bus drivers** — similar roster structure, same problem
- **NHS staff** — complex rotating shifts, high burnout from admin
- **Airline crew** — international scheduling complexity, high income, willing to pay
- **General shift workers** — retail, logistics, security

#### Direct Roster Integration

At scale, remove the photo upload entirely. Work directly with TOCs to pull roster data via API — Shiftly becomes a live, always-accurate view of a driver's schedule with zero manual input required.

**Depot-level controls for roster clerks and managers:**

- **Roster clerk depot focus** — clerks can be scoped to their specific depot when uploading and managing roster information, with the ability to view other depots when sourcing rest day cover, keeping data entry clean and relevant
- **Driver Traincrew Manager availability view** — managers running the shift can see which drivers are available for cover work without breaching Hidden 18 obligations, removing the need to send blanket emails to an entire depot list just to fill a gap

#### Potential for Growth — TOC Roster Diagram Uploads

TOCs can upload agreed roster diagrams — aligned with union agreements and seasonal timetable changes (winter/summer) — directly into Shiftly. This gives drivers access to two key documents through a single interface:

**Base roster diagrams** — the full line of work for each duty in the roster cycle, including:

- **Start location** — where the driver signs on
- **PNB time** — rest break timing built into the diagram
- **End location** — where the driver signs off

**Daily SHEILA (duty card)** — the driver's specific duty card for each working day, giving a precise breakdown of the day's work. Drivers can view their SHEILA ahead of each shift directly through Shiftly rather than relying on paper copies or depot noticeboards.

Rather than drivers relying on paper diagrams or informal knowledge, everything is accessible through Shiftly as soon as the TOC publishes an updated diagram. Seasonal timetable changes are reflected automatically, keeping drivers informed without any manual re-entry.

**Paperless SHEILA & In-Cab Safety Mode** — a natural step for TOCs already adopting work tablets is to eliminate paper duty cards entirely. Shiftly can serve as the digital SHEILA the driver accesses on their tablet, with a purpose-built safety layer:

- **In-cab restricted mode** — when a driver is on duty and driving, the tablet locks down to a controlled view showing only the SHEILA and essential duty information; all other apps, notifications, and browsing are blocked
- **Duty-aware activation** — restricted mode triggers automatically based on the driver's shift start, removing the need for manual activation
- **Incident and distraction risk reduction** — by restricting access at the hardware level during driving time, the chance of distraction from personal use or unrelated notifications is eliminated, reducing the risk of incidents caused by in-cab device misuse
- **TOC oversight** — TOCs can configure and enforce the restricted mode policy across their fleet of work tablets, ensuring consistent compliance without relying on individual driver discipline

This positions Shiftly not just as a scheduling tool but as an active safety layer in the cab — something TOCs, unions, and regulators would have strong reasons to support.

**Training Academy Integration** — Shiftly can connect with the TOC's training academy to surface training and development activity directly alongside the roster:

- **Training sessions** — classroom-based or route learning sessions scheduled by the academy, visible to the driver in Shiftly
- **Simulator sessions** — booked simulator slots reflected in the calendar automatically
- **Additional learning** — CPD, rules assessments, and other mandatory or voluntary learning flagged through Shiftly
- **Roster clerk input** — clerks can log upcoming training requirements and academy bookings directly into Shiftly, ensuring the driver's calendar always accounts for time away from normal driving duties

#### What Success Looks Like

500+ paying users, at least one TOC partnership in place, and a referral rate that means organic growth outpaces churn.

---

## Pricing

Shiftly runs on a monthly subscription — priced to feel like a no-brainer for any shift worker, but positioned as a proper product that delivers real daily value.

| Plan | Price | What's included |
|---|---|---|
| **Free** | £0/month | MVP only — weekly roster photo → calendar sync (limited syncs per month). Enough to experience the core value |
| **Pro** | £4.99/month | Everything — base roster upload, weekly overrides, annual leave, swaps, voice notes, smart notifications, colour coded calendar, personal events, roster deciphering, lifestyle assistant |
| **Annual** | £49.99/year | Full Pro access — saves ~£10 vs monthly (equivalent to 2 months free) |

The free tier exists to remove friction and let drivers see the value before committing. Once Shiftly is embedded in their daily routine, the upgrade is obvious.

---

## How the Roster Logic Works

Shiftly uses a layered approach to keep the calendar accurate at all times:

1. **Base roster** — the long-cycle foundation (any number of weeks, selected via dropdown), uploaded once and populating the full calendar
2. **Weekly roster** — released each Thursday, this always overrides the base roster for the week ahead
3. **Driver updates** — annual leave, rest day work, and swaps are applied on top, replacing whatever the roster says

The result is a calendar that always reflects what the driver is actually working, not just what was originally scheduled.

---

## The Problem We're Solving

Shift workers, particularly train drivers, deal with:

- Rotating base rosters spanning months or years
- Weekly amendments released on short notice (typically Thursdays)
- No easy way to sync any of this to a personal calendar without manual entry
- Annual leave, swaps, and rest day work tracked informally or not at all
- No single place to ask "what am I working this week?"
- The mental load of managing a complex roster making it harder to switch off and plan personal life around work

Shiftly solves all of this through a single WhatsApp conversation — text, photo, or voice note.

But the problem goes beyond admin. Driving trains is a demanding, high-responsibility job — and the complexity of managing rosters on top of that adds unnecessary stress. Shiftly aims to:

- **Support current drivers** — removing the administrative burden so experienced drivers can focus on the job and protect their time outside of work
- **Motivate and encourage new drivers** — one of the barriers to entering the profession is the perceived complexity of managing shift life; Shiftly removes that fear by making it simple and manageable from day one
- **Enable a healthier work-life balance** — when a driver can clearly see their schedule, plan ahead, and trust that their calendar is accurate, they can genuinely disconnect during rest time and be present outside of work

By solving these problems for train drivers — the most complex and regulated end of the shift work spectrum — Shiftly builds a foundation that naturally extends to other industries facing the same challenges. Bus drivers, NHS staff, airline crew, and wider shift workers all carry the same administrative burden and the same impact on their personal lives. A product that works for train drivers works for all of them.