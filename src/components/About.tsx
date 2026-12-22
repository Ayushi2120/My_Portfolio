import { GraduationCap } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col items-center text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
              WHO <span className="text-accent-copper">AM I</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#D97736] via-[#B96D42] to-[#96552F]" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Authentic AR/VR Project Visuals (No fantasy or AI stock art) */}
          <Reveal direction="left" className="lg:col-span-5" delayMs={80}>
            <div className="glass-panel hud-corners rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#D97736]">
                  AR / VR PROJECT CAPTURES
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#A5A5A5]">
                  UNITY · XR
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

          {/* Right Column: Clean, Authentic Profile Narrative */}
          <Reveal direction="right" className="lg:col-span-7" delayMs={140}>
            <div className="glass-panel hud-corners relative overflow-hidden rounded-3xl p-7 sm:p-9">
              <div className="pointer-events-none absolute right-0 top-0 h-36 w-36 rounded-full bg-[#D97736]/[0.05] blur-3xl" />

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
              <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-[#303236] bg-[#111315] p-4">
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
