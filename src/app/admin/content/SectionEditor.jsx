'use client';

import { useEffect, useId, useState } from 'react';
import { SECTIONS } from '@/lib/content';
import { saveSection, uploadPhoto } from '../actions';

const MAX_EDGE = 2560;
const SMALL_BUTTON = 'py-2 text-[13px] underline hover:text-[#F5F5F3] disabled:opacity-40 disabled:no-underline';

// Shrinks the photo and re-saves it as JPEG. This also removes the GPS location phones store in photos.
async function toJpeg(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not convert photo'))), 'image/jpeg', 0.82)
  );
}

function PhotoField({ id, value, onChange, onBusy }) {
  const [state, setState] = useState({});

  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setState({ busy: true });
    onBusy(1);
    try {
      const form = new FormData();
      form.set('photo', await toJpeg(file), 'photo.jpg');
      const result = await uploadPhoto(form);
      if (result.url) onChange(result.url);
      setState({ error: result.error });
    } catch {
      setState({ error: 'This photo could not be uploaded. Check your connection, or try a JPG or PNG.' });
    }
    onBusy(-1);
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {value && <img src={value} alt="" className="h-24 w-32 object-cover border border-[#282824]" />}
      <input id={id} type="file" accept="image/*" onChange={pick} disabled={state.busy} className="max-w-full text-[13px]" />
      <span role="status" className={state.error ? 'text-red-300' : ''}>
        {state.busy ? 'Uploading…' : state.error}
      </span>
    </div>
  );
}

// Rows carry an _id so a photo upload still lands on its own row after reordering. The server drops it.
function ListField({ value, onChange, onBusy, one, fields }) {
  const move = (from, to) =>
    onChange((list) => {
      const next = [...list];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
  const blank = () => ({
    _id: crypto.randomUUID(),
    ...Object.fromEntries(fields.map(([key, , type]) => [key, type === 'stars' ? 5 : ''])),
  });

  return (
    <div className="space-y-4">
      {value.map((item, i) => (
        <fieldset key={item._id} className="ref-card p-5 min-w-0">
          <legend className="px-2 text-[#F5F5F3] first-letter:uppercase">{`${one} ${i + 1}`}</legend>
          <Fields
            fields={fields}
            value={item}
            onBusy={onBusy}
            onChange={(update) => onChange((list) => list.map((row) => (row._id === item._id ? update(row) : row)))}
          />
          <div className="mt-3 flex gap-5">
            <button type="button" className={SMALL_BUTTON} disabled={i === 0} onClick={() => move(i, i - 1)}>
              Move up
            </button>
            <button type="button" className={SMALL_BUTTON} disabled={i === value.length - 1} onClick={() => move(i, i + 1)}>
              Move down
            </button>
            <button
              type="button"
              className={SMALL_BUTTON}
              disabled={value.length === 1}
              onClick={() => onChange((list) => list.filter((row) => row._id !== item._id))}
            >
              Remove
            </button>
          </div>
        </fieldset>
      ))}
      <button type="button" className="btn-outline-rect" onClick={() => onChange((list) => [...list, blank()])}>
        Add {one}
      </button>
    </div>
  );
}

// onChange takes an updater function, so a slow upload never overwrites text typed meanwhile
function Fields({ fields, value, onChange, onBusy }) {
  const prefix = useId();
  return (
    <div className="space-y-5">
      {fields.map(([key, label, type, options = {}]) => {
        const id = `${prefix}${key}`;
        const set = (next) => onChange((v) => ({ ...v, [key]: next }));
        if (type === 'list') {
          return (
            <div key={key}>
              <h2 className="text-[#F5F5F3] mb-3">{label}</h2>
              <ListField
                value={value[key]}
                onBusy={onBusy}
                onChange={(update) => onChange((v) => ({ ...v, [key]: update(v[key]) }))}
                one={options.one}
                fields={options.fields}
              />
            </div>
          );
        }
        return (
          <div key={key}>
            <label htmlFor={id} className="block text-[12px] mb-1.5">
              {label}
              {options.optional && ' (optional)'}
            </label>
            {type === 'line' && (
              <input id={id} className="ref-input h-11" maxLength={options.max ?? 200} value={value[key]} onChange={(e) => set(e.target.value)} />
            )}
            {type === 'text' && (
              <textarea id={id} className="ref-input" rows={4} maxLength={2000} value={value[key]} onChange={(e) => set(e.target.value)} />
            )}
            {type === 'image' && <PhotoField id={id} value={value[key]} onChange={set} onBusy={onBusy} />}
            {type === 'stars' && (
              <select id={id} className="ref-input h-11" value={value[key]} onChange={(e) => set(Number(e.target.value))}>
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            )}
          </div>
        );
      })}
    </div>
  );
}

const withIds = (value) =>
  value.items ? { ...value, items: value.items.map((item) => ({ ...item, _id: crypto.randomUUID() })) } : value;

export default function SectionEditor({ section, initial }) {
  const [value, setValue] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [uploads, setUploads] = useState(0);
  const [status, setStatus] = useState({});

  // Row ids are random, so they are added in the browser only
  useEffect(() => setValue(withIds(initial)), [initial]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!value) return null;

  const change = (update) => {
    setValue(update);
    setDirty(true);
    setStatus({});
  };

  const save = async (e) => {
    e.preventDefault();
    setStatus({ busy: true });
    try {
      const result = await saveSection(section, value);
      setStatus(result);
      if (result.saved) setDirty(false);
    } catch {
      setStatus({ error: 'Not saved. Check your connection and try again.' });
    }
  };

  return (
    <form onSubmit={save}>
      <fieldset disabled={status.busy} className="min-w-0">
        <Fields
          fields={SECTIONS[section].fields}
          value={value}
          onChange={change}
          onBusy={(n) => setUploads((count) => count + n)}
        />
      </fieldset>
      <div className="sticky bottom-0 mt-8 py-4 flex flex-wrap items-center gap-4 bg-[#131312] border-t border-[#282824]">
        <button type="submit" disabled={status.busy || uploads > 0} className="btn-gold-rect disabled:opacity-60">
          {status.busy ? 'Saving…' : uploads > 0 ? 'Uploading photo…' : 'Save and publish'}
        </button>
        <span role="status" className={status.error ? 'text-red-300' : ''}>
          {status.error || (status.saved && 'Published. Reload the website to see it.') || (dirty && 'Unsaved changes')}
        </span>
      </div>
    </form>
  );
}
