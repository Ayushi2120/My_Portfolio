import { GraduationCap } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col items-start">
            <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
              WHO <span className="text-accent-copper">AM I</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Authentic AR/VR Project Visuals */}
          <Reveal direction="left" className="lg:col-span-5" delayMs={80}>
            <div className="rounded-2xl border border-[#303236]/80 bg-[#111315]/70 p-4 backdrop-blur-sm sm:p-5">
              <div className="mb-3.5 flex items-center justify-between border-b border-[#303236]/60 pb-2.5">
                <span className="font-mono text-xs font-medium text-[#D97736]">
                  AR / VR Project Captures
                </span>
                <span className="font-mono text-[11px] text-[#A5A5A5]">
                  Unity · XR
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {ABOUT_DATA.projectVisuals.map((vis) => (
                  <div
                    key={vis.title}
                    className="group relative aspect-video overflow-hidden rounded-xl border border-[#303236] bg-[#111315]"
                  >
                    <video
                      src={vis.src}
                      muted
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 1;
                      }}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090A]/85 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5">
                      <div className="truncate font-display text-[11px] font-bold text-[#F4F1EB]">
                        {vis.title}
                      </div>
                      <div className="truncate font-mono text-[9px] tracking-wider text-[#D97736]">
                        {vis.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Open Editorial Narrative */}
          <Reveal direction="right" className="lg:col-span-7" delayMs={140}>
            <div className="relative border-l border-[#B96D42]/40 pl-6 sm:pl-8">
              <h3 className="font-display text-2xl font-bold text-[#F4F1EB] sm:text-3xl">
                {ABOUT_DATA.headingPrefix}{' '}
                <span className="text-accent-copper">{ABOUT_DATA.headingAccent}</span>
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
                {ABOUT_DATA.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Verified Education */}
              <div className="mt-6 flex items-start gap-3.5 rounded-xl border border-[#303236]/80 bg-[#111315]/75 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#303236] bg-[#17191C] text-[#D97736]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-xs font-bold tracking-wide text-[#F4F1EB] sm:text-sm">
                    {ABOUT_DATA.education.degree}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[#A5A5A5]">
                    {ABOUT_DATA.education.institution}
                  </div>
                </div>
              </div>

              {/* Focus Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {ABOUT_DATA.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#303236] bg-[#111315] px-3 py-1 font-mono text-xs font-medium text-[#D97736]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
