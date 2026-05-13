# Shiftly — Onboarding Rules

How Shiftly attracts, welcomes, and guides drivers from first contact to paying user.

---

## Attracting New Users

Drivers don't find tools through ads — they trust recommendations from colleagues. Every acquisition channel reflects that.

| Channel | How it works |
|---|---|
| **Driver referrals** | Existing users share a personal referral link via WhatsApp — opens a chat with Shiftly instantly |
| **Depot QR codes** | Printed cards or posters in rest rooms and depots — scan to open WhatsApp and start |
| **Union channels** | ASLEF and RMT newsletters, notice boards, and rep word of mouth |
| **Facebook groups** | Train driver communities on Facebook — organic posts and peer recommendations |
| **Family advocates** | Partners who benefit from view-only calendar sharing recommend Shiftly to the driver's colleagues |

**Rule:** Never rely on paid ads to acquire the first 100 users. If drivers aren't telling other drivers about Shiftly, the product isn't good enough yet.

---

## New User Onboarding Flow

The entire onboarding happens inside WhatsApp. No app download, no account creation form, no friction.

### Step 1 — First Contact

Driver clicks a referral link, scans a QR code, or searches for Shiftly on WhatsApp. A chat opens automatically.

Shiftly sends:
> *"Hi, I'm Shiftly — your personal shift assistant. I'll help you keep your calendar up to date without any manual entry. What's your name?"*

**Rule:** First message must be warm, human, and clear about what Shiftly does. No jargon, no list of features — just one simple promise.

---

### Step 2 — Calendar Connection

Shiftly asks which calendar to connect:

> *"Which calendar do you use — Apple or Google?"*

Driver selects. Shiftly sends a secure connection link. Once connected, Shiftly confirms:

> *"Perfect. Your calendar is connected and ready to go."*

**Rule:** Calendar connection must complete in this step. Do not proceed to roster upload until the calendar is confirmed connected.

---

### Step 3 — First Roster Upload (The Aha Moment)

> *"Now send me a photo or screenshot of your weekly roster and I'll add it to your calendar straight away."*

Driver sends the photo. Shiftly reads it, populates the calendar, and replies with a clear summary:

> *"Done! I've added 4 shifts to your calendar this week:*
> *- Mon 06:15 Early*
> *- Wed 14:30 Late*
> *- Thu 22:00 Night*
> *- Sat 06:00 Early*
>
> *Rest days: Tuesday, Friday, Sunday."*

**Rule:** The summary must always show exactly what was added. Drivers need to trust what Shiftly has done before they rely on it.

---

### Step 4 — Colour Coding Setup

> *"Would you like to colour code your shifts? I can use different colours for earlies, lates, nights, and rest days — just tell me your preferences."*

Driver sets colours conversationally. Shiftly confirms and applies them.

**Rule:** Colour coding is optional at onboarding. If the driver skips it, offer again after the first week.

---

### Step 4b — Roster Release Day

Immediately after colour coding, Shiftly asks the driver which day their weekly roster is typically released:

> *"One quick question — what day does your weekly roster usually come out? That way I'll know when to remind you to send it over."*

Driver replies with their day (e.g. Thursday, Friday). Shiftly confirms:

> *"Got it — I'll prompt you every [day] to send your updated roster."*

This day is saved to the driver's profile and used for all future weekly roster reminders.

**Rule:** Roster release day must be captured during onboarding. All weekly roster prompts are sent on this day going forward. If the driver's release day changes, they can update it at any time by telling Shiftly conversationally.

---

### Step 5 — Free Tier Explanation

> *"You're all set on the free plan. Whenever your next week's roster is available, just send it over and I'll keep your calendar updated.*
>
> *When you're ready, upgrading to Pro unlocks your full base roster, smart notifications, annual leave tracking, shift swaps, and more — all for £4.99/month."*

**Rule:** Mention Pro once, clearly, without pressure. No countdown timers, no urgency tricks. The product sells itself.

---

### Step 6 — First Week Check-In

Three days after onboarding, Shiftly sends:

> *"How are you getting on? If you have any questions or want to try anything new, just ask."*

**Rule:** One check-in only. Do not message users repeatedly unless they engage first.

---

## Existing User Flow

### New Feature Announcements

When a significant new feature launches, Shiftly notifies existing users once via WhatsApp:

> *"Something new in Shiftly — [feature name]. Here's how it works: [one line]. Want to try it? Just say yes."*

**Rule:** Feature announcements must be opt-in to activate. Never push a change to a user's calendar or settings without their confirmation.

---

### Upgrade Prompts

Free users are prompted to upgrade at natural moments — not on a timer:

- After their third weekly roster sync: *"You've synced 3 rosters. Ready to upload your full base roster? Upgrade to Pro for £4.99/month."*
- When they ask about a Pro feature: *"That's a Pro feature — want to unlock it for £4.99/month?"*
- After a referral: *"Your referral just signed up — you've both got a free month of Pro."*

**Rule:** Maximum one upgrade prompt per week per user. Never prompt immediately after a complaint or error.

---

### Referral Flow

When a Pro user wants to refer a colleague:

> *"Want to share Shiftly with a colleague? Here's your personal link — when they sign up, you both get a month free."*

Driver shares the link via their own WhatsApp. The referred driver's onboarding flow starts from Step 1 above, with the referral tracked automatically.

**Rule:** Referral reward must be applied immediately and confirmed to both parties via WhatsApp.

---

### Family Sharing Setup

Pro users can add a partner or family member with view-only access:

> *"Want to share your calendar with your partner so they can plan around your shifts? I'll send them a view-only link — they won't be able to make any changes."*

Partner receives a link to a read-only view of the driver's calendar. No WhatsApp account required on the partner's side.

**Rule:** View-only is absolute — partners cannot edit, add, or delete any events. This must be made clear to both the driver and the partner upfront.

---

## Tool Integrations

What Shiftly connects to, why, and exactly when in the onboarding flow each integration is triggered.

---

### Integration Map

| Tool | Purpose | When It's Connected |
|---|---|---|
| **WhatsApp Business API** | Core channel — all conversation, reminders, and updates | Step 1 — first contact |
| **Google Calendar** | Sync shifts and personal events for Android users | Step 2 — calendar setup |
| **Apple Calendar (iCloud/CalDAV)** | Sync shifts and personal events for iOS users | Step 2 — calendar setup |
| **OCR / AI Vision** | Read roster photos and screenshots and extract shift data | Step 3 — first roster upload |
| **Speech-to-Text** | Transcribe voice notes into actionable updates | First time driver sends a voice note |
| **Work Email (Gmail / Outlook)** | Pull shift swap confirmations automatically | Pro — swap setup conversation |
| **Stripe** | Subscription payments and billing management | Upgrade to Pro |

---

### Step-by-Step Integration Triggers

#### Step 1 — First Contact (WhatsApp Business API)

Triggered the moment the driver opens a chat with Shiftly.

- WhatsApp Business API is the foundation — every message, reminder, and notification runs through it
- No other integration is triggered yet
- Driver simply starts a conversation

**Rule:** The WhatsApp connection is invisible to the driver — it just feels like opening a chat.

---

#### Step 2 — Calendar Setup (Google Calendar or Apple Calendar)

Triggered immediately after the driver confirms their name.

Shiftly asks:
> *"Which calendar do you use — Apple or Google?"*

- **Google Calendar** → Shiftly sends an OAuth authorisation link. Driver taps, grants access, returns to WhatsApp. Connection confirmed.
- **Apple Calendar** → Shiftly sends an iCloud CalDAV setup link or a .ics subscription link. Driver follows steps, returns to WhatsApp. Connection confirmed.

Shiftly confirms:
> *"Your calendar is connected. I'll add shifts directly to it from now on."*

**Rule:** Do not proceed to roster upload until calendar connection is confirmed. If the driver struggles, Shiftly offers a simple step-by-step walkthrough inside WhatsApp.

---

#### Step 3 — First Roster Upload (OCR / AI Vision)

Triggered when the driver sends their first roster photo or screenshot.

- AI Vision reads the image and extracts shift dates, times, and types (early, late, night, rest day)
- Extracted data is mapped to the connected calendar
- Shiftly returns a clear summary of what was found and added

**Rule:** If the image is unclear or unreadable, Shiftly asks the driver to resend rather than guessing. Accuracy is non-negotiable.

---

#### Voice Notes (Speech-to-Text)

Triggered the first time a driver sends a voice note instead of typing.

- Speech-to-text transcribes the audio
- Shiftly processes the transcription as a normal text instruction
- No setup required — it activates automatically on first use

Shiftly confirms what it heard before taking action:
> *"I heard: 'Add annual leave from the 14th to the 21st of June.' Is that right?"*

**Rule:** Always confirm the transcription before making any calendar change. Voice input must be as accurate as text input.

---

#### Shift Swaps — Work Email (Gmail / Outlook)

Triggered when a Pro driver sets up swap tracking for the first time.

Shiftly prompts:
> *"Want me to watch your work email for swap confirmations? I can update your calendar automatically when a swap is approved. Which email do you use — Gmail or Outlook?"*

- **Gmail** → OAuth authorisation link sent via WhatsApp
- **Outlook** → Microsoft OAuth authorisation link sent via WhatsApp

Driver grants read-only access to relevant emails. Shiftly watches for swap confirmation language and updates the calendar automatically.

**Rule:** Read-only email access only — Shiftly never sends emails on the driver's behalf. This must be stated clearly before the driver authorises access.

---

#### Upgrade to Pro (Stripe)

Triggered when the driver chooses to upgrade from free to Pro.

Shiftly sends a secure Stripe payment link via WhatsApp:
> *"Here's your secure payment link — takes less than a minute. Once confirmed, Pro features are active straight away."*

- Payment handled entirely via Stripe
- On successful payment, Pro features unlock immediately
- Driver receives confirmation in WhatsApp

**Rule:** Payment link must open in the driver's browser — never collect card details inside WhatsApp. Stripe handles all payment security.

---

### Integration Rules Summary

| Rule | Reason |
|---|---|
| Calendar must connect before roster upload | No point reading a roster with nowhere to put it |
| OCR confirms before writing to calendar | Drivers must trust every entry Shiftly adds |
| Voice notes always confirmed before action | Transcription errors could cause wrong shifts to be added |
| Work email is read-only | Drivers must feel safe connecting — Shiftly never acts on their behalf |
| Payment via Stripe link only | Card details never pass through WhatsApp |
| Each integration introduced at the right moment | Front-loading all permissions at once would overwhelm the driver and reduce trust |

---

## Reminders Journey

How Shiftly notifies drivers about their work, shifts, and schedule — timely, relevant, and never intrusive.

---

### Shift Reminders

The most important reminder Shiftly sends. Context-aware based on shift start time so drivers are never caught off guard.

| Shift Type | Start Time | When Shiftly Notifies |
|---|---|---|
| **Early** | Before 08:00 | Night before at 21:00 + 1 hour before shift |
| **Late** | 08:00–16:00 | Morning of at 07:00 + 1 hour before shift |
| **Night** | After 20:00 | Afternoon of at 15:00 + 1 hour before shift |
| **Rest day work** | Any | Same rules as above based on actual start time |

Example messages:

> *"Early start tomorrow — you're on at 05:45. Rest up."*

> *"You're on at 14:00 today. Leaving at the right time?"*

> *"Night shift tonight at 22:30 — your afternoon is yours."*

**Rule:** Shift reminders are on by default. Drivers can adjust timing preferences or turn off specific reminder types via WhatsApp conversation at any time.

---

### Reminder Timing Preferences

During onboarding and at any point via conversation, drivers can personalise when and how they're reminded:

> *"When would you like me to remind you about your shifts? I can notify you the night before, on the morning, one hour before — or any combination."*

Driver sets their preference conversationally. Shiftly confirms and applies it immediately.

**Rule:** Always confirm preference changes. Never assume a preference has been understood without confirming it back to the driver.

---

### Quiet Hours

Shiftly never sends non-urgent messages during quiet hours.

- **Default quiet hours:** 23:00–06:00
- The only exception is a shift reminder for a very early start (e.g. 04:30) where a 21:00 night-before reminder is sent instead of anything during quiet hours
- Drivers can adjust their own quiet hours via WhatsApp

**Rule:** No marketing messages, check-ins, or feature prompts during quiet hours — ever.

---

### Weekly Roster Reminder

When a driver's roster is due, Shiftly sends a prompt to remind them to send their updated weekly roster. Because different TOCs release rosters on different days, Shiftly adapts to the driver's own release pattern rather than assuming a fixed day:

> *"Your next week's roster should be available soon — send me a screenshot when it's out and I'll update your calendar."*

Once the driver has built the habit (three consecutive roster submissions), the prompt stops unless the driver misses a week.

**Rule:** Prompts are sent on the roster release day the driver selected at sign-up. Do not send on any other day. Do not send if the driver has already submitted their roster that week. If the driver wants to change their release day, they can do so at any time via WhatsApp and Shiftly updates all future prompts accordingly.

---

### Annual Leave Reminders

When a driver has annual leave logged in Shiftly:

- **One week before leave starts:** *"Your annual leave starts in 7 days — anything to sort before you go?"*
- **Day before leave starts:** *"Last shift before your leave tomorrow. Enjoy the time off."*
- **Day of return:** *"Welcome back — your next shift is [day] at [time]. Want me to pull your updated roster?"*

**Rule:** Return reminder only sends if the driver hasn't already submitted a new roster during their leave period.

---

### Shift Swap Reminders

When a swap is logged in Shiftly:

- Confirmation sent immediately when the swap is recorded
- Reminder sent 48 hours before the swapped shift as if it were a normal shift reminder

> *"Reminder — you swapped into a shift on [day] at [time]. Treat it like any other shift."*

**Rule:** Swapped shifts follow the same reminder timing rules as regular shifts based on start time.

---

### Base Roster Reminders

When a new base roster cycle is approaching:

> *"Your current base roster ends in 2 weeks. When the new one is released, send it over and I'll update your full calendar."*

If the driver is on a long cycle (60 or 100 weeks), this only triggers when there are 14 days remaining on the current cycle.

**Rule:** One reminder per roster cycle end. Do not send multiple prompts.

---

### Personal Event Reminders

For non-work events added to the calendar via Shiftly:

- Driver sets a reminder preference when adding the event conversationally
- Default is a reminder on the morning of the event at 08:00

> *"Reminder — [event name] today at [time]."*

**Rule:** Personal event reminders must be clearly distinct from shift reminders. Shiftly should never confuse a personal event with a work shift in its messaging.

---

### Reminder Rules Summary

| Rule | Reason |
|---|---|
| Shift reminders are context-aware by start time | A 04:30 start needs a night-before nudge, not a morning-of one |
| All reminder preferences set conversationally | Keeps everything inside WhatsApp — no settings menu to find |
| Quiet hours respected by default (23:00–06:00) | Drivers on nights need sleep — Shiftly must not be the thing that wakes them |
| Thursday prompt stops after habit is formed | Avoid becoming noise once the behaviour is established |
| Swapped shifts inherit standard reminder rules | Consistency — driver shouldn't need to think about it |
| Personal events clearly worded differently to work shifts | Trust depends on Shiftly never mixing up work and personal |
| Maximum one reminder type per event | No stacking — one reminder per shift, per event, per trigger |

---

## Re-Engagement Journey

Keeping drivers active after the initial excitement. The goal is to become a habit, not a novelty.

### Week 1–2 — Establishing the Habit

The weekly roster submission is the anchor. Shiftly sends a gentle prompt each time the roster is due until it becomes automatic:

> *"Your next week's roster should be out — send me a screenshot when you have it and I'll update your calendar."*

**Rule:** Stop sending roster prompts once the driver has submitted three rosters in a row. They've built the habit — don't become noise.

---

### Month 1 — Deepening Engagement

After 30 days, Shiftly sends a personal summary:

> *"You've been using Shiftly for a month. Here's what I've tracked so far:*
> *- 12 shifts added to your calendar*
> *- 4 earlies, 3 lates, 3 nights, 2 rest day changes*
> *- Roughly X hours of manual entry saved."*

Follow with one relevant nudge based on what they haven't used yet:

> *"You haven't set up your base roster yet — want to upload it so I can populate the full year?"*

**Rule:** The nudge must be based on actual usage gaps — not a generic upsell. One nudge only.

---

### Lapsed Users — Missed Two or More Roster Updates

If a driver hasn't sent a roster update in two weeks, Shiftly checks in:

> *"I haven't heard from you in a couple of weeks — everything okay? If your roster changed or you're on leave, just let me know and I'll update your calendar."*

If no response after a further week:

> *"Still here whenever you need me. Just send a message to pick up where we left off."*

**Rule:** Maximum two re-engagement messages before going silent. Do not chase. If they come back, welcome them without referencing the gap.

---

### Seasonal Re-Engagement

At key moments in the shift worker calendar, Shiftly proactively adds value:

| Moment | Message |
|---|---|
| **New base roster released** | *"Is there a new base roster out? Send it over and I'll update everything."* |
| **Bank holiday period approaching** | *"Bank holiday coming up — want me to check your roster and highlight any long weekend opportunities?"* |
| **Annual leave window opens** | *"Leave booking season — want me to look at your roster and suggest the best weeks to maximise your time off?"* |
| **New year** | *"New year, new roster cycle — send me your updated base roster when it's released."* |

**Rule:** Seasonal messages must be timely and relevant. Send no more than one per month. Never send one if the driver has been active in the last 7 days.

---

### Winning Back Churned Users

If a Pro user cancels their subscription, Shiftly sends one message after 30 days:

> *"It's been a month since you left Shiftly. If things have changed and you'd like to come back, your roster history is still here — just say the word and we'll pick up where we left off."*

If they rejoin within 90 days of cancelling, offer a discount:

> *"Welcome back — first month back is half price. Your calendar will be updated as soon as you send your next roster."*

**Rule:** One win-back message only. No guilt, no pressure. Make returning easy.

---

## Data Privacy & GDPR

Shiftly is built on trust. Drivers share their schedule, their personal calendar, and their time with Shiftly — that data belongs to them and is never used against them.

---

### What Data Shiftly Collects

| Data | Why It's Collected | How Long It's Kept |
|---|---|---|
| **First name** | Personalisation — so Shiftly can address the driver naturally | Until account deletion |
| **WhatsApp number** | Core channel — needed to send and receive messages | Until account deletion |
| **Roster data** | Extracting shift information to populate the calendar | Processed and discarded after calendar sync — raw images not stored |
| **Calendar events** | Writing shifts and personal events to the driver's calendar | Stored only in the driver's own calendar (Google or Apple) — Shiftly does not retain a copy |
| **Voice note transcriptions** | Converting spoken instructions to text | Transcribed and discarded immediately — audio not stored |
| **Shift patterns** | Tracking nights, earlies, lates for the driver's own reference | Retained while account is active, deleted on request |
| **Annual leave & swap records** | Keeping the calendar accurate | Retained while account is active, deleted on request |
| **Payment data** | Processing Pro subscriptions | Handled entirely by Stripe — Shiftly never sees or stores card details |

**Rule:** Shiftly collects the minimum data needed to do the job. Nothing more.

---

### What Data Is Never Collected

- Location data
- Biometric data
- Browsing history
- Data from the driver's contacts
- Any data from the driver's email beyond swap confirmation matching (read-only, keyword-specific)

---

### What Data Is Shared

#### With Other Drivers

Only the following is ever visible to another driver — and only in the context of a shift swap where both parties have initiated contact:

- **First name** — to identify who the swap is with
- **Duty number** — so the other driver knows exactly what shift is being swapped
- **Duty location** — only if the driver has provided it, so the other driver knows where the duty is based

Nothing beyond these three fields is shared:

- No phone number shared
- No shift history shared
- No personal calendar events shared
- No salary, grade, or employment details shared

**Rule:** Name, duty number, and duty location (if provided) only — swap context only. Nothing beyond what is needed to identify the driver and the shift being swapped.

---

#### With Family Members (View-Only Sharing)

When a driver enables family sharing, their partner or family member receives a read-only view of the driver's work calendar.

- The family member sees shift times and types only
- No personal events are included unless the driver explicitly adds them to the shared view
- The family member's identity is not collected or stored by Shiftly

**Rule:** Family sharing is always driver-initiated and driver-controlled. It can be revoked at any time via WhatsApp.

---

#### With Third Parties

Shiftly does not sell, rent, or share personal data with any third party for commercial purposes — ever.

The only third-party services that handle driver data are:

| Service | What They Handle | Why |
|---|---|---|
| **WhatsApp (Meta)** | Message delivery | Core channel |
| **Google / Apple** | Calendar sync | Driver's own calendar |
| **Stripe** | Payment processing | Subscription billing |
| **AI / OCR provider** | Roster image processing | Extracting shift data |
| **Speech-to-text provider** | Voice note transcription | Converting audio to instruction |

Each of these is necessary for Shiftly to function. Drivers are informed of these integrations during onboarding.

**Rule:** If a third-party integration is ever removed or replaced, drivers are notified in advance.

---

### GDPR Compliance

Shiftly operates in full compliance with UK GDPR. Drivers have the following rights, all exercisable via WhatsApp:

| Right | What It Means | How to Exercise |
|---|---|---|
| **Right to access** | Driver can request a full copy of all data Shiftly holds on them | Say "Send me my data" in WhatsApp |
| **Right to erasure** | Driver can request all their data be permanently deleted | Say "Delete my account" in WhatsApp |
| **Right to rectification** | Driver can correct any inaccurate data | Say "Update my details" in WhatsApp |
| **Right to restriction** | Driver can pause processing of their data without deleting their account | Contact Shiftly support via WhatsApp |
| **Right to portability** | Driver can request their data in a readable format | Say "Export my data" in WhatsApp |
| **Right to object** | Driver can object to any specific use of their data | Contact Shiftly support via WhatsApp |

**Lawful basis for processing:** Shiftly processes personal data under the lawful basis of **contract performance** (the driver has agreed to the service) and **legitimate interest** (reminders and roster management that directly benefit the driver).

**Rule:** All GDPR requests are acknowledged within 24 hours and fulfilled within 30 days.

---

### Data Storage & Security

- All data stored on UK/EU-based servers
- Data encrypted in transit (TLS) and at rest (AES-256)
- Roster images and voice notes deleted immediately after processing
- Shiftly employees cannot access individual driver calendar data
- Data breach notification to affected users within 72 hours of discovery, in line with UK GDPR requirements

---

### B2B Considerations — V2 / V3

As Shiftly expands into partnerships with train operating companies (TOCs), unions, and other employers, the relationship between employer data and driver data changes significantly. The B2B model is built around the employer being the **source of roster data** — not a passive observer of it.

---

#### How B2B Works

In the B2B model, the TOC or employer holds centralised roster information. Rather than drivers uploading photos of their roster, the employer pushes roster data directly to Shiftly. Shiftly then distributes the relevant shifts to each driver's personal calendar automatically.

This means:

- Roster updates flow from employer → Shiftly → driver's calendar
- Drivers no longer need to photograph or manually submit their roster
- When the weekly roster is released, all affected drivers are updated simultaneously
- Base roster changes, duty amendments, and cancellations propagate in real time

**This is the V3 end state — Shiftly becomes the live link between the employer's scheduling system and every driver's personal calendar.**

---

#### What Employers Have Access To

In a B2B arrangement, the employer is the originating source of work data. As such, they have full visibility of:

- Driver names and associated duty information
- Roster schedules — base roster, weekly amendments, duty numbers, locations, start and finish times
- Shift types — earlies, lates, nights, rest days
- Duty changes, cancellations, and amendments as they are issued

This is data the employer already holds. Shiftly acts as the distribution layer — taking what the employer knows and getting it into each driver's personal calendar without manual effort.

---

#### What Employers Will Never See

Even in a full B2B integration, the following remains private to the driver:

- Personal calendar events added by the driver outside of work
- Annual leave intentions before they are formally submitted through official channels
- Shift swap conversations and history within Shiftly
- Lifestyle, health, or personal assistant usage within Shiftly
- Family sharing connections and partner calendar access
- How individual drivers interact with or use Shiftly outside of roster data

**Rule:** The employer provides the roster. Everything the driver does with that roster inside Shiftly — how they plan around it, what personal events they add, who they share it with — is theirs alone.

---

#### Driver Transparency in B2B

When Shiftly is deployed as a B2B product, drivers are informed clearly:

- That their employer is the source of their roster data in Shiftly
- Exactly what the employer can and cannot see
- That their personal usage of Shiftly remains private

**Rule:** Drivers must never feel that Shiftly is a monitoring tool deployed by their employer. It is a personal assistant that happens to receive roster data from the employer — the distinction must be clear and maintained at all times.

---

## Core Onboarding Rules

| Rule | Reason |
|---|---|
| Everything happens in WhatsApp | No friction, no new app to learn |
| Never make a calendar change without confirming it | Drivers must trust every action Shiftly takes |
| Always show a summary of what was added or changed | Transparency builds trust |
| One upgrade prompt per week maximum | Respect the user's experience |
| One check-in message after onboarding | Don't become noise in their WhatsApp |
| Referral rewards applied immediately | Delayed rewards kill referral momentum |
| View-only family sharing is strictly read-only | Driver's schedule is theirs to manage |
| Feature announcements are opt-in to activate | No surprise changes to calendar or settings |
| Roster release day captured at sign-up | Ensures prompts are sent on the right day for each driver's TOC — not a one-size-fits-all assumption |