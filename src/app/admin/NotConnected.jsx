export default function NotConnected() {
  return (
    <div role="alert" className="ref-card p-6 max-w-xl">
      <h1 className="text-[#F5F5F3] font-medium mb-2">Can’t reach the database</h1>
      <p>Reload the page in a minute. If this is a new setup, follow the Supabase steps in .env.example.</p>
    </div>
  );
}
