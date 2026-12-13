'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { adminSignedIn } from '@/lib/adminAccess';
import { cleanSection } from '@/lib/content';
import { LEAD_STATUSES } from '@/lib/leads';
import { CONTENT_TAG, uploadsUrl } from '@/lib/siteContent';
import { supabase } from '@/lib/supabase';

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const SIGNED_OUT = { error: 'You’re signed out. Sign in again in another tab, then come back and retry.' };
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

export async function saveLead(_previous, form) {
  if (!adminSignedIn()) return SIGNED_OUT;
  const id = String(form.get('id'));
  const status = String(form.get('status'));
  const notes = String(form.get('notes') ?? '').trim();
  if (!UUID.test(id) || !Object.hasOwn(LEAD_STATUSES, status)) return { error: 'This enquiry could not be saved.' };
  if (notes.length > 5000) return { error: 'Keep notes under 5000 characters.' };

  try {
    await supabase(`/rest/v1/leads?id=eq.${id}`, {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({ status, notes }),
    });
  } catch (err) {
    console.error('Lead not saved:', err);
    return { error: 'Not saved. Please try again.' };
  }
  return { saved: true };
}

export async function deleteLead(id) {
  if (!adminSignedIn()) return SIGNED_OUT;
  if (!UUID.test(id)) return { error: 'This enquiry could not be deleted.' };
  try {
    await supabase(`/rest/v1/leads?id=eq.${id}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } });
  } catch (err) {
    console.error('Lead not deleted:', err);
    return { error: 'Not deleted. Please try again.' };
  }
  return {};
}

export async function saveSection(section, input) {
  if (!adminSignedIn()) return SIGNED_OUT;
  let value;
  try {
    value = cleanSection(section, input, uploadsUrl());
  } catch (err) {
    return { error: err.message };
  }
  try {
    await supabase('/rest/v1/site_content?on_conflict=section', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ section, value, updated_at: new Date().toISOString() }),
    });
  } catch (err) {
    console.error('Section not saved:', err);
    return { error: 'Not saved. Please try again.' };
  }
  revalidateTag(CONTENT_TAG);
  revalidatePath('/');
  return { saved: true };
}

export async function uploadPhoto(form) {
  if (!adminSignedIn()) return SIGNED_OUT;
  const file = form.get('photo');
  if (!file || typeof file === 'string') return { error: 'Choose a photo.' };
  const bytes = Buffer.from(await file.arrayBuffer());
  // The editor converts every photo to JPEG first, so anything else did not come from it
  if (bytes.length < 3 || bytes.length > MAX_PHOTO_BYTES || bytes.readUIntBE(0, 3) !== 0xffd8ff) {
    return { error: 'This photo could not be used. Try another one.' };
  }
  const name = `${crypto.randomUUID()}.jpg`;
  try {
    await supabase(`/storage/v1/object/site/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'max-age=31536000' },
      body: bytes,
      signal: AbortSignal.timeout(30_000),
    });
  } catch (err) {
    console.error('Photo not uploaded:', err);
    return { error: 'Not uploaded. Please try again.' };
  }
  return { url: uploadsUrl() + name };
}
