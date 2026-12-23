import { useRef, useState, type MouseEvent } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

const FIRST_NAME_OFFSETS = [
  { x: -16, y: 22, r: -5 },
  { x: 10, y: -18, r: 4 },
  { x: -10, y: 24, r: -4 },
  { x: 12, y: -16, r: 5 },
  { x: -8, y: 20, r: -4 },
  { x: 14, y: 18, r: 4 },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0, textX: 0, textY: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 0.75], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const figureX = useTransform(scrollYProgress, [0, 0.75], [0, 64]);
  const figureY = useTransform(scrollYProgress, [0, 0.75], [0, -40]);
  const figureScale = useTransform(scrollYProgress, [0, 0.75], [1, 0.94]);
  const figureOpacity = useTransform(scrollYProgress, [0, 0.68], [1, 0]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 5,
      ry: nx * 7,
      px: nx * 10,
      py: ny * 7,
      textX: nx * -6,
      textY: ny * -4,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0, textX: 0, textY: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16"
    >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* LEFT SIDE: Name, Title, Short Headline, Short Intro, 2 CTAs */}
            <motion.div
              style={{ y: textY, opacity: textOpacity }}
              className="lg:col-span-7"
            >
              <motion.div
                animate={{ x: tilt.textX * 0.5, y: tilt.textY * 0.5 }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              >
                <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl xl:text-[5rem]">
                  <span className="block text-[#F4F1EB] drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
                    {HERO_DATA.firstName.split('').map((char, idx) => {
                      const off = FIRST_NAME_OFFSETS[idx % FIRST_NAME_OFFSETS.length];
                      return (
                        <motion.span
                          key={`fn-${idx}`}
                          initial={{ opacity: 0, x: off.x, y: off.y, rotate: off.r }}
                          animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                          transition={{
                            duration: 0.6,
                            delay: 0.1 + idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>

                  <span className="mt-1.5 block overflow-hidden">
                    <span className="inline-flex">
                      {HERO_DATA.lastName.split('').map((char, idx) => (
                        <motion.span
                          key={`ln-${idx}`}
                          initial={{ opacity: 0, y: '110%' }}
                          animate={{ opacity: 1, y: '0%' }}
                          transition={{
                            duration: 0.55,
                            delay: 0.35 + idx * 0.055,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="text-accent-copper inline-block transition-transform duration-300 hover:-translate-y-1"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-mono text-xs font-semibold tracking-[0.18em] text-[#D97736] sm:text-sm"
              >
                {HERO_DATA.title}
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-display text-xl font-bold leading-snug tracking-wide text-[#F4F1EB] sm:text-2xl"
              >
                <span className="block">
                  {HERO_DATA.headlineLine1Prefix}
                  <span className="text-[#D97736]">{HERO_DATA.headlineLine1Accent}</span>
                  {HERO_DATA.headlineLine1Suffix}
                </span>
                <span className="mt-1 block">
                  {HERO_DATA.headlineLine2Prefix}
                  <span className="text-[#B96D42]">{HERO_DATA.headlineLine2Accent}</span>
                  {HERO_DATA.headlineLine2Suffix}
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 max-w-lg text-sm leading-relaxed text-[#A5A5A5] sm:text-base"
              >
                {HERO_DATA.intro}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-[#D97736] px-7 py-3.5 font-display text-xs font-bold tracking-[0.15em] text-[#08090A] shadow-[0_8px_24px_rgba(217,119,54,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B96D42]"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F4F1EB]/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative z-10">EXPLORE MY WORK</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl border border-[#B96D42]/65 bg-[#17191C] px-7 py-3.5 font-display text-xs font-semibold tracking-[0.15em] text-[#F4F1EB] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97736] hover:bg-[#111315]"
                >
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-[#D97736]" />
                    <span>LET&apos;S CONNECT</span>
                  </span>
                </a>
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE: Naturally Framed Transparent Cutout Portrait */}
            <motion.div
              style={{ x: figureX, y: figureY, scale: figureScale, opacity: figureOpacity }}
              className="flex justify-center lg:col-span-5 lg:justify-end"
            >
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex w-full max-w-[235px] justify-center sm:max-w-[265px] lg:max-w-[290px]"
                style={{ perspective: '1000px' }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-full"
                >
                  <div
                    className="relative transition-transform duration-300 ease-out"
                    style={{
                      transform: `translate3d(${tilt.px}px, ${tilt.py}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    }}
                  >
                    <img
                      src={HERO_DATA.photo}
                      alt="Ayushi Sachindra Padhy"
                      style={{
                        maskImage:
                          'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
                        WebkitMaskImage:
                          'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
                      }}
                      className="mx-auto aspect-[443/900] h-auto w-full select-none object-contain object-center brightness-[0.9] contrast-[1.05] saturate-[0.95] drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.15 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#A5A5A5] transition-colors hover:text-[#D97736] sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.26em]">
          SCROLL TO EXPLORE
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce text-[#D97736]" />
      </motion.a>
    </section>
  );
}
