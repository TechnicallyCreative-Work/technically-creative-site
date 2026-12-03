# Plan: Indianapolis local services refresh, Gear Rundown podcast, Beech Grove classes, Discord changes

Status: **planning only. Do not merge or deploy** until the new photos are chosen and edited.
Drafted: 2026-11-18. Target: everything live for a **January** start.
Branch: `feat/local-services-podcast-classes` (keep local or draft-only until photos are ready; merge `master` into it regularly, because the news pipeline merges there weekly).

## 1. What exists today (so we change the right things)

| Area | File | Notes |
|---|---|---|
| Local services hub | `src/pages/local-services/index.astro` | 3 tiles (design, consulting, Indianapolis) via `CategoryGrid`. Tile marks are neon PNGs in `src/assets/images/tiles/` |
| Indianapolis page | `src/pages/local-services/indianapolis.astro` | 9 service cards in one grid, photo strip from 5 gallery images, Engine Room venue blurb |
| Membership tiers | `src/pages/membership.astro` | Free / Member ($5) / third "Coming Soon" tier that already says "Podcast studio / practice space access" |
| Discord gating | `src/pages/account.astro`, `src/navigation.ts` | Invite link only shown to paid members. Footer deliberately omits Discord |
| Forms | `src/pages/contact.astro` | Posts to n8n webhook `/webhook/quote-request` (HubSpot + ClickUp + Telegram) |
| Newsletter / waitlist | `src/lib/mailerlite.ts`, `src/pages/api/newsletter/subscribe.ts` | MailerLite groups. One group today (`TechCre8 General`) |
| Events | `src/pages/events.astro` | "Noise Floor" show calendar, n8n feed + submit form |
| Podcast | nothing | Only mentions: membership copy ("Podcast guest signup (via Discord)") |
| Analytics | `public/tc-analytics.js` | New forms get `form_start` / `form_submit` automatically. Each needs a `generate_lead` push on success |

## 2. Proposed site changes

### 2a. Indianapolis Local Services (update + add)
Add three offerings to the Indianapolis page and the hub copy:

1. **Podcast sessions, I run it.** Recording and engineering for your show: setup, live mixing, and a clean file delivered. Optional add-ons: editing, show notes, cover art. Booked by inquiry.
2. **Space rental: podcast and band practice.** Hourly booking. Two rate cards (podcast / band practice).
3. **Classes (Beech Grove, starting January).** Two-hour class, music production and/or graphic design with Canva. Gets its own section or page with date, place, price and a sign-up/waitlist.

Structure options (decision needed, see section 6):
- **A (recommended):** keep one Indianapolis page, add the three cards, and give Classes and Space Rental their own pages (`/local-services/classes`, `/local-services/studio-rental`) linked from cards. Better for search and for linking from flyers/QR codes.
- **B:** everything on the one page. Faster, but the page is already 9 cards long.

Also: refresh the photo strip and tile art (see section 4), and reconcile the "Podcast studio / practice space access" third membership tier with direct rental (section 5).

### 2b. Gear Rundown podcast page (`/gear-rundown`)
- Show pitch: what it is, who it's for, format, length, cadence, January start.
- Hosts and the guest profile (who should apply).
- **Be a guest** form: name, email, instrument/gear focus, links, availability, what gear they'd talk about.
- **Join the waitlist** form (email only, MailerLite group `Gear Rundown Waitlist`).
- Where to listen (placeholders until feeds exist) and a free Discord invite.
- Nav: add to footer and Shows & Events page and a homepage mention. The header is already full (10 items), so a header item means swapping or grouping something. Decision needed.
- Guest signups also create a row in a **guest list** (ClickUp list via an n8n webhook, same pattern as the quote-request and event-submit workflows; workflows go in the "Technically Creative" team project, not personal).

### 2c. Classes: Beech Grove
- Page with class description, who it's for, what you'll learn/make, what to bring, 2 hr format, date(s), location, price, capacity.
- Sign-up approach TBD (own form, venue's registration, or both). Waitlist for the next session.
- Structured data (`Course` / `Event`) so it shows well in search.

### 2d. Discord: free to join, $5 for certain channels
Copy changes (easy, ships with the rest):
- Free tier lists "Discord community (general channels)".
- Member tier lists "Members-only Discord channels" instead of "Discord community access".
- `/account` shows the Discord invite to everyone logged in. Public pages can link the same free invite.
- Update the Member blurb and metadata description in `membership.astro`.

The part that is **not** just copy: Discord has to enforce the split.
- On the Discord side: create a "Member" role and lock the paid channels to it (server-side config only the server owner can do).
- Getting that role onto paying members, in order of effort:
  1. **Manual (launch option):** you assign the role from the Stripe customer list. Fine for the first few members in January.
  2. **Automated:** member links their Discord on `/account` (Discord OAuth), a Stripe webhook / n8n flow adds or removes the role when the subscription starts or ends. Needs a Discord bot token and the Discord developer app. Roughly a day of work plus testing.
  3. **Discord's built-in server subscriptions:** no custom code, but it replaces Stripe for this perk and has its own fees and eligibility rules.
- Podcast **guest signup moves to the website** (section 2b), not Discord, so it stays free and visible.

### 2e. Setlist and guest list (for the January start)
Needs your input on what "setlist" means (episode lineup? segment rundown? live-show set?). Draft assumption: an episode/segment lineup for the first 6-8 episodes plus a guest pipeline.
- Guest pipeline in ClickUp: Applied, Contacted, Scheduled, Recorded, Published.
- Episode lineup: ClickUp list with one task per episode (topic, guest, gear segments, recording date).
- Discord channels: `#guest-lounge`, `#gear-talk`, `#episode-ideas` (member-only ones decided with section 2d).

## 3. Forms and tracking (shared work)

Four new forms: guest signup, waitlist, class sign-up/interest, rental/podcast-session inquiry.
- Build **one reusable form component** with the validated email check and the `generate_lead` / `form_error` pushes, so we don't repeat the contact-page email regex bug.
- Each posts to an n8n webhook (HubSpot contact + ClickUp task + Telegram alert, like the quote flow). Waitlist goes straight to MailerLite.
- GA4: reuse `generate_lead`; distinguish by `form_id` (`podcast-guest`, `podcast-waitlist`, `class-signup`, `rental-inquiry`). No new key events needed. Add `waitlist_join` only if you want it counted separately.
- GTM: no change needed, the existing engagement trigger already matches `generate_lead`.

## 4. Photo and asset shopping list (blocking item)

Replace/refresh in the Indianapolis gallery strip (currently: bedroom studio, desk2, AI desk render, Vantablak live x2):
- [ ] Space: wide shot, podcast setup (mics, table, treatment), band-practice layout, gear close-ups
- [ ] Action shots: a recording session in progress (with permission), the class (once it runs)
- [ ] Gear Rundown cover art (square, 3000x3000) plus a banner (16:9)
- [ ] Class graphics: one for music production, one for Canva/graphic design (landscape + square for social)
- [ ] New neon tile marks for the hub (podcast, studio rental, classes), matching the existing additive-neon-on-black style in `src/assets/images/tiles/`
- [ ] OG/share image for the podcast page

Specs: JPG/PNG/WebP sources, at least 2000px on the long side, descriptive filenames (`studio-podcast-setup-01.jpg`), alt text drafted by us. Keep originals; the site builds the responsive sizes.

## 5. Membership page cleanup
- The "Coming Soon" third tier says "Podcast studio / practice space access". Rental will exist as a normal bookable service, so either remove that tier, rename it (e.g., "Studio Member" with discounted hours), or keep it as is until you decide. Decision needed.

## 6. Open questions for you (answers unblock the build)

**Classes (Beech Grove)**
1. Exact venue name and address ("In Process" in Beech Grove?) and may we name/link them?
2. Day(s) and time, start date, number of sessions, price, max seats?
3. One class that covers both topics, or two separate classes (music production, Canva)?
4. How do people register: your site, the venue, or both?

**Space rental and podcast sessions**
5. Where is the space (your studio, Engine Room, other)? How much address detail is public?
6. Hourly rates and any packages (podcast vs band practice)? Minimum booking length? Deposit?
7. What's included (mics, interface, amps, drum kit, headphones)? Capacity? House rules and insurance/liability wording?
8. Booking method: inquiry form only, or a live calendar (Google Calendar appointment schedule)?
9. What does "I run the session" cover and what do you charge (engineer-only, plus editing)?

**Gear Rundown**
10. Show details: format, length, cadence, who hosts, any sponsors, first recording date?
11. Where will it be hosted (Spotify/Apple/YouTube/RSS host)? Feeds can be added later.
12. Guest criteria and what to ask on the signup form.
13. What do you mean by "setlist" (see 2e)?

**Discord**
14. Which channels are free and which are the $5 ones?
15. OK to start with manual role assignment in January and automate later?

**Process**
16. Keep the branch local, or push it as a Draft PR so Netlify gives a private preview link for review? (A preview is not production.)
17. Header nav: add "Podcast", or tuck it under Shows & Events and the footer?

## 7. Suggested sequence

1. **Now (Nov):** you pick answers to section 6 and start the photos/art (section 4). I draft copy for all pages once the answers are in.
2. **Early Dec:** build the pages, reusable form, and n8n/MailerLite plumbing on the branch. Draft PR for preview if you want.
3. **Mid Dec:** drop in the final photos, proof every page on mobile and desktop, set up Discord roles.
4. **Late Dec:** merge `master` in, final check, merge. Launch announcement in the newsletter.
5. **January:** first guest recordings, first class, collect waitlist and feedback.

## 8. Not doing (unless you say otherwise)
- No payment/booking system for rentals in v1 (inquiry first, calendar later).
- No automation of Discord roles for the January launch (manual first).
- No changes to Stripe pricing or the $5 membership itself.
