import { ArrowUpRight } from 'lucide-react';
import {
  APPLIED_SKILLS_DATA,
  CERTIFICATIONS_DATA,
  type CertificationItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

interface CertificationsProps {
  onSelectItem: (item: CertificationItem) => void;
}

function CredentialGrid({
  items,
  onSelect,
}: {
  items: CertificationItem[];
  onSelect: (item: CertificationItem) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item, idx) => (
        <Reveal key={item.id} delayMs={idx * 40}>
          <div className="interactive-card flex h-full flex-col justify-between rounded-xl border border-[#303236]/90 bg-[#111315]/75 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-[#B96D42]/80 hover:bg-[#17191C]/90">
            <div>
              <h3 className="font-display text-sm font-bold leading-snug text-[#F4F1EB]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs text-[#A5A5A5]">{item.issuer}</p>
            </div>

            <div className="mt-6 border-t border-[#303236]/70 pt-3.5">
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#B96D42]/50 bg-[#111315] px-4 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-[#F4F1EB] transition-all duration-200 hover:border-[#D97736] hover:bg-[#D97736]/12 hover:text-[#D97736]"
              >
                <span>VIEW</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Certifications({ onSelectItem }: CertificationsProps) {
  return (
    <>
      <section id="certifications" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col items-start">
              <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
                CERTIFIED <span className="text-accent-copper">EXPERTISE</span>
              </h2>
            </div>
          </Reveal>

          <CredentialGrid items={CERTIFICATIONS_DATA} onSelect={onSelectItem} />
        </div>
      </section>

      <section id="applied-skills" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-12 flex flex-col items-start">
              <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
                MICROSOFT <span className="text-accent-copper">APPLIED SKILLS</span>
              </h2>
            </div>
          </Reveal>

          <CredentialGrid items={APPLIED_SKILLS_DATA} onSelect={onSelectItem} />
        </div>
      </section>
    </>
  );
}
