'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { LEAD_STATUSES } from '@/lib/leads';
import { saveLead } from './actions';

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-gold-rect disabled:opacity-60">
      {pending ? 'Saving…' : 'Save'}
    </button>
  );
}

export default function LeadForm({ id, status, notes }) {
  const [result, action] = useFormState(saveLead, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <label className="block">
        <span className="block text-[12px] mb-1.5">Status</span>
        <select name="status" defaultValue={status} className="ref-input h-11">
          {Object.entries(LEAD_STATUSES).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="block text-[12px] mb-1.5">Notes (only seen here)</span>
        <textarea name="notes" defaultValue={notes} maxLength={5000} rows={4} className="ref-input" />
      </label>
      <div className="flex items-center gap-4">
        <SaveButton />
        <span role="status" className={result?.error ? 'text-red-300' : ''}>
          {result?.error || (result?.saved && 'Saved')}
        </span>
      </div>
    </form>
  );
}
