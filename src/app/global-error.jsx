'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="bg-[#000000] text-[#9E9D99] min-h-screen flex items-center justify-center p-6 antialiased font-sans">
        <div className="max-w-md w-full text-center bg-[#181816] border border-[#282825] p-8 rounded-[2px]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8B776] mb-3">
            APPLICATION ERROR
          </p>
          <h2 className="text-[24px] text-[#F5F5F3] font-serif mb-4">
            A critical error occurred
          </h2>
          <p className="text-[13px] text-[#9E9D99] mb-6 leading-relaxed">
            We apologize for the inconvenience. Please reload the application.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center bg-[#D8B776] text-[#000000] text-[13px] font-semibold px-5 py-2.5 rounded-[2px]"
          >
            Reload Website
          </button>
        </div>
      </body>
    </html>
  );
}

