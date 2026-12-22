import { ArrowUpRight, Download } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactProps {
  onOpenResume: () => void;
}

export function Contact({ onOpenResume }: ContactProps) {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col items-center text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
              LET&apos;S <span className="text-accent-copper">CONNECT</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#D97736] via-[#B96D42] to-[#96552F]" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Intro & Quick Links */}
          <Reveal direction="left" className="flex flex-col justify-between gap-6 lg:col-span-6" delayMs={60}>
            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D97736]/[0.06] blur-3xl" />
              <h3 className="font-display text-2xl font-bold leading-snug text-[#F4F1EB] sm:text-3xl">
                {CONTACT_DATA.headingPrefix}{' '}
                <span className="text-accent-copper">{CONTACT_DATA.headingAccent}</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
                {CONTACT_DATA.introText}
              </p>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#D97736] px-6 py-3 font-display text-xs font-bold tracking-[0.14em] text-[#08090A] shadow-[0_8px_24px_rgba(217,119,54,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B96D42]"
              >
                {CONTACT_DATA.connectBtnLabel}
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CONTACT_DATA.quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover interactive-card flex items-center justify-center rounded-2xl px-4 py-3.5 font-display text-xs font-semibold tracking-wider text-[#F4F1EB] hover:text-[#D97736]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right: Connect Info Card & Resume */}
          <Reveal direction="right" className="lg:col-span-6" delayMs={120}>
            <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div>
                <h3 className="font-display text-xl font-bold tracking-widest text-[#F4F1EB]">
                  CONNECT
                </h3>

                <div className="mt-6 space-y-5">
                  <div className="rounded-2xl border border-[#303236] bg-[#111315] p-4">
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-[#D97736]">
                      📧 EMAIL
                    </span>
                    <p className="mt-1 text-sm font-medium text-[#F4F1EB] sm:text-base">
                      <a
                        href={`mailto:${CONTACT_DATA.email}`}
                        className="transition-colors hover:text-[#D97736]"
                      >
                        {CONTACT_DATA.email}
                      </a>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#303236] bg-[#111315] p-4">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-[#D97736]">
                        💬 WHATSAPP
                      </span>
                      <p className="mt-1 text-sm font-medium text-[#F4F1EB]">
                        {CONTACT_DATA.whatsapp}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#303236] bg-[#111315] p-4">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-[#B96D42]">
                        📱 CALL
                      </span>
                      <p className="mt-1 text-sm font-medium text-[#F4F1EB]">
                        {CONTACT_DATA.call}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#303236] bg-[#111315] p-4">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-[#D97736]">
                        📍 LOCATION
                      </span>
                      <p className="mt-1 text-sm font-medium text-[#F4F1EB]">
                        {CONTACT_DATA.location}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#303236] bg-[#111315] p-4">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-[#B96D42]">
                        💼 OPEN FOR
                      </span>
                      <p className="mt-1 text-sm font-medium text-[#F4F1EB]">
                        {CONTACT_DATA.openFor}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#303236] pt-6">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#B96D42]/60 bg-[#111315] px-5 py-3 font-display text-xs font-bold tracking-[0.14em] text-[#F4F1EB] transition-all hover:border-[#D97736] hover:text-[#D97736]"
                >
                  <span>VIEW RESUME</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={CONTACT_DATA.resumePath}
                  download
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D97736] px-5 py-3 font-display text-xs font-bold tracking-[0.14em] text-[#08090A] shadow-[0_8px_24px_rgba(217,119,54,0.2)] transition-all hover:bg-[#B96D42]"
                >
                  <span>DOWNLOAD RESUME</span>
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
