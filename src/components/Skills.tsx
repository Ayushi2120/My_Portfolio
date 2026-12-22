import { useEffect, useRef, useState } from 'react';
import { SKILL_CATEGORIES_DATA, TECH_ORBS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const primaryGroup = SKILL_CATEGORIES_DATA[0];
  const secondaryGroups = SKILL_CATEGORIES_DATA.slice(1);

  return (
    <section ref={sectionRef} id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col items-center text-center">
            <span className="mb-2 font-mono text-[11px] tracking-[0.22em] text-[#D97736]">
              CAPABILITIES &amp; ARCHITECTURE
            </span>
            <h2 className="font-display text-2xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-4xl lg:text-5xl">
              MY TECH STACK <span className="text-accent-copper">// WHAT I WORK WITH</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#D97736] via-[#B96D42] to-[#96552F]" />
          </div>
        </Reveal>

        <div className="space-y-6">
          {/* Primary Category: Full-Width Showcase */}
          {primaryGroup && (
            <Reveal direction="up" delayMs={40}>
              <div className="glass-panel hud-corners rounded-3xl p-6 sm:p-7">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#303236] pb-3.5">
                  <h3 className="font-display text-sm font-bold tracking-[0.16em] text-[#D97736] sm:text-base">
                    01 // {primaryGroup.title}
                  </h3>
                  <span className="font-mono text-[11px] text-[#A5A5A5]">
                    {primaryGroup.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                  {primaryGroup.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex flex-col justify-between rounded-2xl border border-[#303236] bg-[#111315]/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B96D42] hover:shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#303236] bg-[#17191C] text-sm text-[#D97736]">
                          {skill.icon}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A5A5A5]">
                          {skill.level}
                        </span>
                      </div>

                      <div className="mt-3">
                        <div className="font-display text-xs font-bold text-[#F4F1EB] group-hover:text-[#D97736]">
                          {skill.name}
                        </div>
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#17191C]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#96552F] via-[#B96D42] to-[#D97736] transition-all duration-1000 ease-out"
                            style={{
                              width: animateBars ? `${skill.width}%` : '0%',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {/* Balanced 3-Column Row for Remaining Categories */}
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {secondaryGroups.map((group, idx) => (
              <Reveal
                key={group.id}
                direction="up"
                delayMs={80 + idx * 60}
                className="h-full"
              >
                <div className="glass-panel hud-corners flex h-full flex-col rounded-3xl p-6">
                  <div className="mb-5 border-b border-[#303236] pb-3.5">
                    <h3 className="font-display text-sm font-bold tracking-[0.15em] text-[#D97736]">
                      0{idx + 2} // {group.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#A5A5A5]">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col justify-center gap-3.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="group rounded-2xl border border-[#303236] bg-[#111315]/90 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B96D42] hover:shadow-[0_12px_26px_rgba(0,0,0,0.45)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#303236] bg-[#17191C] text-sm text-[#D97736]">
                              {skill.icon}
                            </span>
                            <span className="truncate font-display text-xs font-bold text-[#F4F1EB] group-hover:text-[#D97736]">
                              {skill.name}
                            </span>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#A5A5A5]">
                            {skill.level}
                          </span>
                        </div>

                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#17191C]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#96552F] via-[#B96D42] to-[#D97736] transition-all duration-1000 ease-out"
                            style={{
                              width: animateBars ? `${skill.width}%` : '0%',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Tech Orbs */}
        <Reveal delayMs={200}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {TECH_ORBS.map((orb) => (
              <span
                key={orb}
                className="glass-panel interactive-card rounded-full border-[#303236] px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#F4F1EB] transition-all duration-300 hover:-translate-y-1 hover:border-[#B96D42] hover:text-[#D97736]"
              >
                {orb}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
