'use client';

import { useEffect, useRef, useState } from 'react';

const DRAFT_KEY = 'dc-get-started';
const EMPTY = { preferredService: '', timeline: '', location: '', budget: '', message: '', name: '', email: '', phone: '', company: '' };
const TIMELINES = ['As soon as possible', 'In 1 to 3 months', 'In 3 to 6 months', 'Just exploring'];
// Placeholder ranges until the studio confirms its own
const BUDGETS = ['Under US$5,000', 'US$5,000 to US$15,000', 'US$15,000 to US$50,000', 'Over US$50,000', 'Not sure yet'];
const TITLES = ['What can we help with?', 'When would you like to begin?', 'Tell us about the space.', 'How can we reach you?'];

export default function GetStartedFlow({ services, thanksTitle, thanksText }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const heading = useRef(null);
  const moved = useRef(false);
  const inFlight = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
      if (saved) setData({ ...EMPTY, ...saved });
    } catch {}
  }, []);

  // Move focus to the new question after a step change, not on first load
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step, sent]);

  const go = (next) => {
    moved.current = true;
    setError('');
    setStep(next);
  };

  const change = (e) => {
    const next = { ...data, [e.target.name]: e.target.value };
    setData(next);
    setError('');
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch {}
  };

  const submit = async (e) => {
    e.preventDefault();
    // The timeline is appended to the message, so a blank message would pass the server's length check
    if (step === 2 && data.message.trim().length < 5) return setError('Please describe what you would like done.');
    if (step < TITLES.length - 1) return go(step + 1);
    if (inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setError('');
    const { timeline, budget, message, ...rest } = data;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...rest, message: `${message.trim()}\n\nTimeline: ${timeline}\nBudget: ${budget}` }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Your request was not sent. Please try again.');
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {}
      moved.current = true;
      setSent(true);
    } catch (err) {
      setError(err instanceof TypeError ? 'Your request was not sent. Check your connection and try again.' : err.message);
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="animate-in">
        <h1 ref={heading} tabIndex={-1} className="font-editorial text-[34px] sm:text-[44px] text-[var(--ink)] mb-4 outline-none">
          {thanksTitle}
        </h1>
        <p className="text-[var(--muted)] text-[14px] leading-relaxed max-w-md mb-8">{thanksText}</p>
        <a href="/" className="btn-outline-rect">Back to the site</a>
      </div>
    );
  }

  const choices = (name, options) => (
    <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <legend className="sr-only">{TITLES[step]}</legend>
      {options.map((option) => (
        <label
          key={option}
          className="flex items-center gap-3 min-h-[56px] px-4 py-3 rounded-[2px] border border-[var(--line)] bg-[var(--card)] text-[14px] text-[var(--ink)] cursor-pointer transition-colors hover:border-[var(--line-strong)] has-[:checked]:border-[#D8B776] has-[:checked]:bg-[var(--tint)]"
        >
          <input type="radio" name={name} value={option} required checked={data[name] === option} onChange={change} className="accent-[#D8B776] [color-scheme:dark] shrink-0" />
          {option}
        </label>
      ))}
    </fieldset>
  );

  const field = (name, label, props) => {
    const Tag = props.rows ? 'textarea' : 'input';
    return (
      <div>
        <label htmlFor={name} className="block text-[12px] text-[var(--ink-2)] mb-1.5 font-medium">{label}</label>
        <Tag id={name} name={name} value={data[name]} onChange={change} className={`ref-input ${props.rows ? 'resize-y' : 'h-11'}`} {...props} />
      </div>
    );
  };

  return (
    <form onSubmit={submit}>
      <p className="text-[12px] text-[var(--muted)] mb-3">Step {step + 1} of {TITLES.length}</p>
      <div aria-hidden="true" className="grid grid-cols-4 gap-1.5 mb-9">
        {TITLES.map((title, i) => (
          <span key={title} className={`h-[2px] transition-colors duration-300 ${i <= step ? 'bg-[#D8B776]' : 'bg-[var(--line)]'}`} />
        ))}
      </div>

      <div key={step} className="animate-in">
        <h1 ref={heading} tabIndex={-1} className="font-editorial text-[30px] sm:text-[40px] text-[var(--ink)] mb-7 outline-none">
          {TITLES[step]}
        </h1>

        {step === 0 && choices('preferredService', [...services, 'Not sure yet'])}
        {step === 1 && choices('timeline', TIMELINES)}
        {step === 2 && (
          <div className="space-y-4">
            {field('location', 'Where is the property? (optional)', { maxLength: 150 })}
            {field('message', 'What would you like done?', { rows: 6, required: true, minLength: 5, maxLength: 2900 })}
            <div>
              <label htmlFor="budget" className="block text-[12px] text-[var(--ink-2)] mb-1.5 font-medium">Rough budget</label>
              <select id="budget" name="budget" required value={data.budget} onChange={change} className="ref-input h-11 [color-scheme:dark]">
                <option value="" disabled>Select a range</option>
                {BUDGETS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-4">
            <p className="text-[13px] text-[var(--muted)] border-l border-[#D8B776] pl-3">
              {[data.preferredService, data.timeline, data.budget, data.location].filter(Boolean).join(' · ')}
            </p>
            {field('name', 'Name', { required: true, minLength: 2, maxLength: 120, autoComplete: 'name' })}
            {field('email', 'Email', { required: true, type: 'email', maxLength: 120, autoComplete: 'email' })}
            {field('phone', 'Phone (optional)', { type: 'tel', maxLength: 40, autoComplete: 'tel' })}
            {/* Honeypot: off-screen and skipped by keyboard and screen readers */}
            <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <input name="company" tabIndex={-1} autoComplete="off" value={data.company} onChange={change} />
            </div>
            <p className="text-[12px] text-[var(--muted)]">Your details are used to respond to your enquiry and are strictly confidential.</p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-5 text-[13px] p-3 rounded-[2px] border bg-red-950/30 border-red-800/40 text-red-200">{error}</p>
      )}

      <div className="flex items-center justify-between mt-9">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="btn-outline-rect min-h-[44px]">Back</button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={sending} className="btn-gold-rect min-h-[44px] disabled:opacity-60">
          {step < TITLES.length - 1 ? 'Continue' : sending ? 'Sending...' : 'Send request'}
        </button>
      </div>
    </form>
  );
}
