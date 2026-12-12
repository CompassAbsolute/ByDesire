import 'server-only';
import { DEFAULTS } from './content';
import { supabase } from './supabase';

export const CONTENT_TAG = 'site-content';
export const uploadsUrl = () =>
  process.env.SUPABASE_URL && `${process.env.SUPABASE_URL}/storage/v1/object/public/site/`;

/**
 * Saved content over the defaults. Without Supabase the site runs on the defaults. If Supabase is set
 * but unreachable this throws, so Next keeps serving the last good page instead of old wording.
 */
export async function getContent({ fresh = false } = {}) {
  if (!process.env.SUPABASE_URL) return DEFAULTS;
  const rows = await supabase(
    '/rest/v1/site_content?select=section,value',
    fresh ? {} : { cache: 'force-cache', next: { tags: [CONTENT_TAG] } }
  );
  const saved = Object.fromEntries(rows.map((r) => [r.section, r.value]));
  return Object.fromEntries(Object.entries(DEFAULTS).map(([k, v]) => [k, { ...v, ...saved[k] }]));
}
