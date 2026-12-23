import {
  ArrowUpRight,
  Award,
  BarChart3,
  ClipboardCheck,
  Cloud,
  Code2,
  Cpu,
  KeyRound,
  LayoutGrid,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  APPLIED_SKILLS_DATA,
  CERTIFICATIONS_DATA,
  type CertificationItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

interface CertificationsProps {
  onSelectItem: (item: CertificationItem) => void;
}

const CREDENTIAL_ICONS: Record<string, LucideIcon> = {
  azure: Cloud,
  'AZ-900': Cloud,
  hackathon: Award,
  g2G: Award,
  pmi: ClipboardCheck,
  communication: MessageSquare,
  genai: Sparkles,
  powerbi: BarChart3,
  ai: Cpu,
  cyber: ShieldCheck,
  LearnKey: ClipboardCheck,
  azureai: Cpu,
  automate: Zap,
  powerapps: LayoutGrid,
  azuretasks: Cloud,
  csharp: Code2,
  entra: KeyRound,
  copilot: ShieldCheck,
};

function CredentialGrid({
  items,
  onSelect,
}: {
  items: CertificationItem[];
  onSelect: (item: CertificationItem) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item, idx) => {
        const IconComponent = CREDENTIAL_ICONS[item.id] ?? Award;
        return (
          <Reveal key={item.id} delayMs={idx * 40}>
            <div className="glass-panel glass-panel-hover interactive-card flex h-full flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#303236] bg-[#111315] text-[#D97736]">
                  <IconComponent className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-sm font-bold leading-snug text-[#F4F1EB]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#A5A5A5]">{item.issuer}</p>
              </div>

              <div className="mt-5 border-t border-[#303236] pt-3">
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#B96D42]/50 bg-[#111315] px-4 py-2 font-display text-[11px] font-bold tracking-[0.14em] text-[#F4F1EB] transition-all duration-200 hover:border-[#D97736] hover:bg-[#D97736] hover:text-[#08090A]"
                >
                  <span>VIEW</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export function Certifications({ onSelectItem }: CertificationsProps) {
  return (
    <>
      <section id="certifications" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-14 flex flex-col items-center text-center">
              <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
                CERTIFIED <span className="text-accent-copper">EXPERTISE</span>
              </h2>
              <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#D97736] via-[#B96D42] to-[#96552F]" />
            </div>
          </Reveal>

          <CredentialGrid items={CERTIFICATIONS_DATA} onSelect={onSelectItem} />
        </div>
      </section>

      <section id="applied-skills" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="mb-14 flex flex-col items-center text-center">
              <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
                MICROSOFT <span className="text-accent-copper">APPLIED SKILLS</span>
              </h2>
              <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#D97736] via-[#B96D42] to-[#96552F]" />
            </div>
          </Reveal>

          <CredentialGrid items={APPLIED_SKILLS_DATA} onSelect={onSelectItem} />
        </div>
      </section>
    </>
  );
}
