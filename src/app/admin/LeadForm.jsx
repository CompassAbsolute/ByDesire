'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { LEAD_STATUSES } from '@/lib/leads';
import { deleteLead, saveLead } from './actions';

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-gold-rect disabled:opacity-60">
      {pending ? 'Saving…' : 'Save'}
    </button>
  );
}

function DeleteButton({ id, name }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState('');
  const remove = () => {
    if (!window.confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) return;
    setError('');
    start(async () => {
      const result = await deleteLead(id).catch(() => ({ error: 'Not deleted. Check your connection and try again.' }));
      if (result?.error) return setError(result.error);
      start(() => router.refresh());
    });
  };
  return (
    <>
      {error && <span role="alert" className="text-red-300">{error}</span>}
      <button type="button" onClick={remove} disabled={pending} className="ml-auto min-h-[44px] text-red-300 hover:text-red-200 hover:underline disabled:opacity-60">
        {pending ? 'Deleting…' : 'Delete'}
      </button>
    </>
  );
}

export default function LeadForm({ id, name, status, notes }) {
  const router = useRouter();
  const [result, action] = useFormState(saveLead, null);
  // Actions do not redraw the list here, because middleware.js marks them as forwarded
  useEffect(() => {
    if (result?.saved) router.refresh();
  }, [result, router]);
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
      <div className="flex flex-wrap items-center gap-4">
        <SaveButton />
        <span role="status" className={result?.error ? 'text-red-300' : ''}>
          {result?.error || (result?.saved && 'Saved')}
        </span>
        <DeleteButton id={id} name={name} />
      </div>
    </form>
  );
}
