// Quick Fixes: fixed-price micro services sold by the hour.
// One source of truth for the /services/quick-fixes page.
//
// Booking: each duration has its own paid Google Calendar appointment schedule
// (Stripe checkout happens on Google's booking page). Paste the real links below.
// While a link is empty, its buttons fall back to the contact form so nothing breaks.

export const HOURLY_RATE = 60;

export const BOOKING_LINKS: Record<1 | 2 | 3, string> = {
  1: '', // TODO: Google appointment schedule "Quick Fix - 1 hour ($60)"
  2: '', // TODO: Google appointment schedule "Quick Fix - 2 hours ($120)"
  3: '', // TODO: Google appointment schedule "Quick Fix - 3 hours ($180)"
};

export const bookingHref = (hours: 1 | 2 | 3): string => BOOKING_LINKS[hours] || '/contact#form';

export interface QuickFix {
  title: string;
  /** Short line under the title. */
  subtitle: string;
  hours: 1 | 2 | 3;
  /** What the client gets. */
  includes: string[];
  /** What the client sends before the slot. */
  send: string;
  category: 'audio' | 'tech';
}

export const quickFixes: QuickFix[] = [
  {
    title: 'Track Cleanup',
    subtitle: 'Denoise and repair one track',
    hours: 1,
    category: 'audio',
    includes: [
      'Hiss, hum, clicks, pops and room noise removed',
      'One audio file up to 6 minutes',
      'Cleaned WAV at your original sample rate',
      'One small revision within 7 days',
    ],
    send: 'The raw audio file (WAV preferred) and a note on what bothers you most.',
  },
  {
    title: 'Mix Check',
    subtitle: 'Expert ears on your mix',
    hours: 1,
    category: 'audio',
    includes: [
      'Full listen on studio monitors and headphones',
      'Timestamped notes with specific fixes, ranked by impact',
      'Loudness and frequency balance check against your reference',
      'Short screen-recorded walkthrough',
    ],
    send: 'Your mix (WAV), one reference track, and where it will be released.',
  },
  {
    title: 'Quick Master',
    subtitle: 'One song, streaming ready',
    hours: 1,
    category: 'audio',
    includes: [
      'Master for streaming with loudness and peak report',
      'WAV and MP3 delivery',
      'One small revision within 7 days',
    ],
    send: 'A final stereo mix (WAV, no limiter on the master bus) and one reference track.',
  },
  {
    title: 'Session Guitar Part',
    subtitle: 'One guitar line, recorded for your song',
    hours: 2,
    category: 'audio',
    includes: [
      'One part up to 4 minutes: rhythm, lead, ambient or riff',
      '6, 7 or 8 string, tone matched to your references',
      'Edited, comped take plus a clean DI for re-amping',
      'One small revision within 7 days',
    ],
    send: 'A rough mix or stems, the tempo and key, and a reference or idea for the part.',
  },
  {
    title: 'Vocal Tune & Time',
    subtitle: 'Natural pitch and timing on one vocal',
    hours: 2,
    category: 'audio',
    includes: [
      'Pitch correction and timing edits on one lead vocal',
      'Breaths and mouth noise tamed',
      'Edited vocal printed as a WAV that lines up with your session',
      'One small revision within 7 days',
    ],
    send: 'The dry lead vocal, the instrumental, and the tempo and key.',
  },
  {
    title: 'Sound Effects Set',
    subtitle: 'Custom SFX for video, games or apps',
    hours: 2,
    category: 'audio',
    includes: [
      'Up to 5 original sound effects, designed from scratch',
      'Trimmed, named and loudness matched',
      'WAV files ready to drop into your project',
      'One small revision within 7 days',
    ],
    send: 'A list of the sounds you need and a video or screenshot of where they go.',
  },
  {
    title: 'Ableton Session Fix',
    subtitle: 'Live screen share to fix your setup',
    hours: 1,
    category: 'tech',
    includes: [
      'Routing, latency, MIDI controller or template problems solved live',
      'Ableton user since version 6, Max for Live experience',
      'Written recap of every change so you can repeat it',
    ],
    send: 'A short description of the problem and screenshots if you have them.',
  },
  {
    title: 'Automation Quick Fix',
    subtitle: 'One n8n workflow or ClickUp automation',
    hours: 1,
    category: 'tech',
    includes: [
      'Fix or build one small n8n workflow or ClickUp automation',
      'Done live on a screen share or with access you grant',
      'Written recap of what changed and how to maintain it',
    ],
    send: 'What the automation should do, what it does now, and any error messages.',
  },
];
