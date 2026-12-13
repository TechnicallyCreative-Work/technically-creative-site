export const prerender = false;

import type { APIRoute } from 'astro';
import { NEWSLETTER_GROUP_ID, subscribeToMailerLite } from '~/lib/mailerlite';
import { upsertHubspotContact } from '~/lib/hubspot';

// Free Drive Hygiene download: the visitor gives an email, we add it to MailerLite
// (and HubSpot), then hand back the download link to show on the page.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DRIVE_HYGIENE_DOWNLOAD_URL = '/downloads/drive-hygiene/DriveHygiene_v01.zip';

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';

  // Honeypot: bots fill the hidden "website" field. Answer like a success so they move on.
  if (typeof body?.website === 'string' && body.website.trim()) {
    return json({ ok: true, downloadUrl: DRIVE_HYGIENE_DOWNLOAD_URL });
  }

  if (!EMAIL_PATTERN.test(email)) {
    return json({ error: 'Enter a valid email address.' }, 400);
  }

  // Every sign-up joins "TechCre8 General" (which sends the welcome email) and, when
  // MAILERLITE_GROUP_ID_DRIVE_HYGIENE is set, the Drive Hygiene group too.
  const addToMailerLite = async () => {
    await subscribeToMailerLite(email, NEWSLETTER_GROUP_ID);
    const driveHygieneGroup = import.meta.env.MAILERLITE_GROUP_ID_DRIVE_HYGIENE;
    if (driveHygieneGroup) await subscribeToMailerLite(email, driveHygieneGroup);
  };
  const results = await Promise.allSettled([
    addToMailerLite(),
    upsertHubspotContact(email, { leadSource: 'Drive Hygiene' }),
  ]);
  results.forEach((result) => {
    if (result.status === 'rejected') console.error('Drive Hygiene lead routing failed:', result.reason);
  });

  // The email is the price of the download, so at least one list has to have it.
  if (results.every((result) => result.status === 'rejected')) {
    return json({ error: 'Could not save your email right now. Please try again in a minute.' }, 502);
  }

  return json({ ok: true, downloadUrl: DRIVE_HYGIENE_DOWNLOAD_URL });
};
