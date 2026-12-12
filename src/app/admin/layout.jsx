import BrandLogo from '@/components/BrandLogo';
import { requireAdmin } from '@/lib/adminAccess';

export const metadata = { title: 'Admin | Desire Collective', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

// Plain links, not next/link: a full page load lets the editor warn about unsaved changes
export default function AdminLayout({ children }) {
  requireAdmin();
  return (
    <div className="min-h-screen bg-[#131312] text-[#A0A09C] text-[14px]">
      <header className="border-b border-[#282824]">
        <div className="site-container min-h-16 py-3 flex flex-wrap items-center gap-x-8 gap-y-2">
          <span className="flex items-center gap-3 text-[#F5F5F3] font-medium">
            <BrandLogo size={40} />
            Admin
          </span>
          <nav aria-label="Admin" className="flex gap-6">
            <a href="/" className="py-2 hover:text-[#D8B776]">Enquiries</a>
            <a href="/content" className="py-2 hover:text-[#D8B776]">Website</a>
          </nav>
        </div>
      </header>
      <main className="site-container py-10">{children}</main>
    </div>
  );
}
