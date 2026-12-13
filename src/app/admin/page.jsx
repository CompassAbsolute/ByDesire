import { requireAdmin } from '@/lib/adminAccess';
import { daysWaiting, waitingLabel } from '@/lib/emails';
import { LEAD_STATUSES } from '@/lib/leads';
import { supabase } from '@/lib/supabase';
import LeadForm from './LeadForm';
import NotConnected from './NotConnected';

const LIMIT = 200;
const when = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Barbados' });

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-[12px]">{label}</dt>
      <dd className="text-[#F5F5F3] whitespace-pre-wrap">{children}</dd>
    </div>
  );
}

export default async function LeadsPage({ searchParams }) {
  requireAdmin();
  const status = Object.hasOwn(LEAD_STATUSES, searchParams.status ?? '') ? searchParams.status : null;

  let leads;
  try {
    // shortcut: newest 200 only; add paging when a filter regularly reaches that
    leads = await supabase(
      `/rest/v1/leads?select=*&order=created_at.desc&limit=${LIMIT}${status ? `&status=eq.${status}` : ''}`
    );
  } catch (err) {
    console.error('Leads not loaded:', err);
    return <NotConnected />;
  }

  return (
    <>
      <h1 className="font-editorial text-[32px] mb-6">Enquiries</h1>
      <nav aria-label="Filter by status" className="flex flex-wrap gap-x-6 gap-y-2 mb-6">
        {[[null, 'All'], ...Object.entries(LEAD_STATUSES)].map(([key, label]) => (
          <a
            key={label}
            href={key ? `/?status=${key}` : '/'}
            aria-current={key === status ? 'page' : undefined}
            className="py-2 border-b border-transparent hover:text-[#D8B776] aria-[current]:border-[#D8B776] aria-[current]:text-[#F5F5F3]"
          >
            {label}
          </a>
        ))}
      </nav>

      {leads.length === 0 && (
        <p>{status ? 'No enquiries with this status.' : 'No enquiries yet. New ones from the website will show here.'}</p>
      )}

      <ul className="border-t border-[#282824]">
        {leads.map((lead) => (
          <li key={lead.id} className="border-b border-[#282824]">
            <details>
              <summary className="cursor-pointer py-4 grid gap-x-6 gap-y-1 sm:grid-cols-[1.2fr_1.4fr_auto_150px] hover:text-[#F5F5F3]">
                <span className="text-[#F5F5F3] font-medium break-words min-w-0">{lead.name}</span>
                <span className="break-words min-w-0">{lead.preferred_service}</span>
                <time dateTime={lead.created_at}>{when.format(new Date(lead.created_at))}</time>
                <span className={lead.status === 'new' ? 'text-[#D8B776]' : ''}>
                  {LEAD_STATUSES[lead.status]}
                  {lead.status === 'new' && daysWaiting(lead) > 0 && `, ${waitingLabel(daysWaiting(lead))}`}
                </span>
              </summary>
              <div className="pb-8 grid gap-8 lg:grid-cols-2">
                <dl className="space-y-3 break-words min-w-0">
                  <Detail label="Email">
                    <a className="text-[#D8B776] underline" href={`mailto:${encodeURIComponent(lead.email)}`}>{lead.email}</a>
                  </Detail>
                  {lead.phone && <Detail label="Phone">{lead.phone}</Detail>}
                  {lead.location && <Detail label="Property location">{lead.location}</Detail>}
                  <Detail label="Message">{lead.message}</Detail>
                </dl>
                <LeadForm id={lead.id} name={lead.name} status={lead.status} notes={lead.notes} />
              </div>
            </details>
          </li>
        ))}
      </ul>
      {leads.length === LIMIT && <p className="mt-4">Showing the newest {LIMIT}.</p>}
    </>
  );
}
