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
  const secondaryColSpans = ['lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5'];

  return (
    <section ref={sectionRef} id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col items-start">
            <h2 className="font-display text-2xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-4xl lg:text-5xl">
              MY TECH STACK <span className="text-accent-copper">// WHAT I WORK WITH</span>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8">
          {/* Primary Category: Open Architectural Band */}
          {primaryGroup && (
            <Reveal direction="up" delayMs={40}>
              <div className="border-t border-[#303236]/80 pt-6">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold tracking-[0.12em] text-[#D97736] sm:text-base">
                    {primaryGroup.title}
                  </h3>
                  <span className="font-mono text-xs text-[#A5A5A5]">
                    {primaryGroup.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                  {primaryGroup.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex flex-col justify-between rounded-xl border border-[#303236]/90 bg-[#111315]/75 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B96D42]/80 hover:bg-[#17191C]/90"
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

          {/* Proportional 12-Column Grid for Remaining Categories (3 / 4 / 5 cols) */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {secondaryGroups.map((group, idx) => (
              <Reveal
                key={group.id}
                direction="up"
                delayMs={80 + idx * 60}
                className={secondaryColSpans[idx] ?? 'lg:col-span-4'}
              >
                <div className="border-t border-[#303236]/80 pt-5">
                  <div className="mb-4">
                    <h3 className="font-display text-sm font-bold tracking-[0.12em] text-[#D97736]">
                      {group.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#A5A5A5]">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="group rounded-xl border border-[#303236]/90 bg-[#111315]/75 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B96D42]/80 hover:bg-[#17191C]/90"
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
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {TECH_ORBS.map((orb) => (
              <span
                key={orb}
                className="rounded-full border border-[#303236]/80 bg-[#111315]/70 px-4 py-1.5 font-mono text-xs font-medium tracking-wider text-[#F4F1EB] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B96D42] hover:text-[#D97736]"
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
