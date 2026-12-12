import { requireAdmin } from '@/lib/adminAccess';
import { SECTIONS } from '@/lib/content';
import { getContent } from '@/lib/siteContent';
import NotConnected from '../NotConnected';
import SectionEditor from './SectionEditor';

export default async function ContentPage({ searchParams }) {
  requireAdmin();
  const section = Object.hasOwn(SECTIONS, searchParams.section ?? '') ? searchParams.section : 'hero';

  let content;
  try {
    if (!process.env.SUPABASE_URL) throw new Error('SUPABASE_URL is not set');
    content = await getContent({ fresh: true });
  } catch (err) {
    console.error('Content not loaded:', err);
    return <NotConnected />;
  }

  return (
    <>
      <h1 className="font-editorial text-[32px] mb-6">Website</h1>
      <div className="grid gap-8 lg:grid-cols-[180px_minmax(0,1fr)]">
        <nav aria-label="Website sections" className="flex flex-wrap content-start gap-x-5 lg:flex-col">
          {Object.entries(SECTIONS).map(([key, { label }]) => (
            <a
              key={key}
              href={`/content?section=${key}`}
              aria-current={key === section ? 'page' : undefined}
              className="py-2 hover:text-[#D8B776] aria-[current]:text-[#D8B776]"
            >
              {label}
            </a>
          ))}
        </nav>
        <SectionEditor key={section} section={section} initial={content[section]} />
      </div>
    </>
  );
}
