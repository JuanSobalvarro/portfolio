import React from 'react';
import Section from './Section';

export default function PosterSection(): React.JSX.Element {
  return (
    <Section>
      <div className="mb-6 space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/30">
          Research
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
          Investigation Poster
        </h2>
        <p className="text-sm text-white/65">
          View the investigation poster below, this is the poster I presented at the LARIM 2026 conference.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
        <iframe
          src='/poster_LARIM2026_vertical_b.pdf'
          title="Investigation poster PDF"
          className="h-[55vh] min-h-[360px] w-full md:min-h-[480px]"
        >
          <p className="p-4 text-sm text-white/70">
            Your browser can`t display this PDF.{' '}
            <a
              href='/poster_LARIM2026_vertical_b.pdf'
              target="_blank"
              rel="noreferrer"
              className="text-blue-300 underline underline-offset-4 hover:text-blue-200"
            >
              Open the investigation poster
            </a>
            .
          </p>
        </iframe>
      </div>

      <a
        href='/poster_LARIM2026_vertical_b.pdf'
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex text-sm text-blue-300 transition-colors hover:text-blue-200"
      >
        Open PDF in a new tab
      </a>
    </Section>
  );
}