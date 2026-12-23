import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Play,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  SHOWCASE_REEL_DATA,
  WORK_CATEGORIES,
  type ProjectItem,
  type ShowcaseMediaItem,
  type WorkCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onSelectReelMedia: (item: ShowcaseMediaItem) => void;
}

interface UnifiedCardData {
  id: string;
  title: string;
  category: string;
  categories: WorkCategory[];
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  poster?: string;
  seekTime: string;
  onViewMore: () => void;
}

function CoverFlowCard({
  card,
  offset,
  isMobile,
  onFocus,
}: {
  card: UnifiedCardData;
  offset: number;
  isMobile: boolean;
  onFocus: () => void;
}) {
  const isCenter = offset === 0;
  const absOffset = Math.abs(offset);
  const isVisible = absOffset <= (isMobile ? 1 : 2);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isCenter && hovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      if (!isCenter) {
        videoRef.current.currentTime = Number(card.seekTime) || 0.5;
      }
    }
  }, [isCenter, hovered, card.seekTime]);

  const xStep = isMobile ? 220 : 340;
  const xPos = offset * xStep;
  const zPos = isCenter ? 60 : -110 * absOffset;
  const rotateY = isCenter ? 0 : offset > 0 ? -24 : 24;
  const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
  const opacity = !isVisible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.65 : 0.3;
  const zIndex = 30 - absOffset * 10;

  return (
    <motion.article
      initial={false}
      animate={{
        x: xPos,
        z: zPos,
        rotateY,
        scale,
        opacity,
      }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 28,
        mass: 0.9,
      }}
      style={{
        zIndex,
        transformStyle: 'preserve-3d',
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      onClick={() => {
        if (!isCenter) onFocus();
      }}
      onMouseEnter={() => isCenter && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`glass-panel group absolute left-1/2 top-0 -ml-[160px] flex w-[320px] flex-col overflow-hidden rounded-3xl transition-colors duration-300 sm:-ml-[220px] sm:w-[440px] md:-ml-[245px] md:w-[490px] ${
        isCenter
          ? 'border-[#B96D42]/80 shadow-[0_30px_80px_rgba(0,0,0,0.85),0_0_32px_rgba(217,119,54,0.12)]'
          : 'cursor-pointer border-[#303236] hover:border-[#B96D42]/60'
      }`}
    >
      {/* Subtle copper top reflection on center card */}
      {isCenter && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#D97736]/75 to-transparent"
        />
      )}

      {/* 16:9 Project Thumbnail / Video Preview */}
      <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-[#303236] bg-[#111315]">
        {card.mediaType === 'video' ? (
          <video
            ref={videoRef}
            src={card.poster ? card.mediaSrc : `${card.mediaSrc}#t=${card.seekTime}`}
            poster={card.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={card.mediaSrc}
            alt={card.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17191C]/85 via-transparent to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-md border border-[#303236] bg-[#08090A]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#F4F1EB] backdrop-blur-md">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isCenter && hovered && card.mediaType === 'video'
                ? 'animate-ping bg-[#D97736]'
                : 'bg-[#B96D42]'
            }`}
          />
          <span>
            {card.mediaType === 'video'
              ? isCenter && hovered
                ? 'PLAYING'
                : 'VIDEO'
              : 'IMAGE'}
          </span>
        </div>

        {isCenter && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              card.onViewMore();
            }}
            aria-label={`Preview ${card.title}`}
            className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#303236] bg-[#08090A]/80 text-[#D97736] backdrop-blur-md transition-transform duration-300 hover:scale-110 hover:border-[#B96D42]"
          >
            {card.mediaType === 'video' ? (
              <Play className="h-4 w-4 fill-current" />
            ) : (
              <ImageIcon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {/* Card Information */}
      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="line-clamp-1 font-display text-lg font-bold tracking-wide text-[#F4F1EB] sm:text-xl">
            {card.title}
          </h3>
          <span className="shrink-0 font-mono text-[11px] font-medium tracking-wider text-[#D97736]">
            {card.category}
          </span>
        </div>

        <p className="mt-2.5 line-clamp-2 min-h-[2.6rem] text-xs leading-relaxed text-[#A5A5A5] sm:text-sm">
          {card.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {card.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-[#303236] bg-[#111315] px-2.5 py-0.5 font-mono text-[10px] text-[#A5A5A5]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div
          className={`mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#303236] pt-4 ${
            !isCenter ? 'pointer-events-none opacity-60' : ''
          }`}
        >
          <div className="flex items-center gap-2">
            {card.liveUrl && (
              <a
                href={card.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97736] px-3.5 py-2 font-display text-[10px] font-bold tracking-wider text-[#08090A] transition-colors hover:bg-[#B96D42]"
              >
                <ExternalLink className="h-3 w-3" />
                <span>LIVE DEMO</span>
              </a>
            )}
            {card.githubUrl && (
              <a
                href={card.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#303236] bg-[#111315] px-3.5 py-2 font-display text-[10px] font-semibold tracking-wider text-[#F4F1EB] transition-colors hover:border-[#B96D42] hover:text-[#D97736]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              card.onViewMore();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#B96D42]/60 bg-[#111315] px-3.5 py-2 font-display text-[10px] font-bold tracking-[0.12em] text-[#F4F1EB] transition-colors hover:border-[#D97736] hover:bg-[#D97736] hover:text-[#08090A]"
          >
            <span>VIEW MORE</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ onSelectProject, onSelectReelMedia }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const lastWheelRef = useRef<number>(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const allCards = useMemo<UnifiedCardData[]>(() => {
    const featured: UnifiedCardData[] = PROJECTS_DATA.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.categoryLabel,
      categories: p.categories,
      description: p.description,
      tech: p.tech,
      githubUrl: p.githubUrl,
      mediaType: 'video',
      mediaSrc: p.demoVideo,
      seekTime: '1',
      onViewMore: () => onSelectProject(p),
    }));

    const archive: UnifiedCardData[] = SHOWCASE_REEL_DATA.map((r) => ({
      id: r.id,
      title: r.label,
      category: r.category,
      categories: r.categories,
      description: r.description,
      tech: r.tech,
      liveUrl: r.liveUrl,
      githubUrl: r.githubUrl,
      mediaType: r.type,
      mediaSrc: r.src,
      poster: r.poster,
      seekTime: r.id === 'chemistry-lab' ? '2' : '0.8',
      onViewMore: () => onSelectReelMedia(r),
    }));

    return [...featured, ...archive];
  }, [onSelectProject, onSelectReelMedia]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<WorkCategory, number>();
    for (const cat of WORK_CATEGORIES) {
      counts.set(
        cat,
        cat === 'ALL'
          ? allCards.length
          : allCards.filter((c) => c.categories.includes(cat)).length
      );
    }
    return counts;
  }, [allCards]);

  const filteredCards = useMemo(
    () =>
      activeCategory === 'ALL'
        ? allCards
        : allCards.filter((c) => c.categories.includes(activeCategory)),
    [activeCategory, allCards]
  );

  // Reset index cleanly when switching filters
  const handleSelectCategory = (cat: WorkCategory) => {
    setActiveCategory(cat);
    setActiveIndex(0);
  };

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? filteredCards.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev >= filteredCards.length - 1 ? 0 : prev + 1
    );
  };

  // Mouse Wheel navigation when cursor is inside the carousel stage
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 10) return;
      e.preventDefault();

      const now = performance.now();
      if (now - lastWheelRef.current < 280) return;
      lastWheelRef.current = now;

      if (delta > 0) {
        setActiveIndex((prev) =>
          prev >= filteredCards.length - 1 ? 0 : prev + 1
        );
      } else {
        setActiveIndex((prev) =>
          prev <= 0 ? filteredCards.length - 1 : prev - 1
        );
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [filteredCards.length]);

  // Keyboard Left / Right arrow navigation when carousel is in viewport
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      e.preventDefault();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev >= filteredCards.length - 1 ? 0 : prev + 1
        );
      } else {
        setActiveIndex((prev) =>
          prev <= 0 ? filteredCards.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredCards.length]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    dragStartX.current = e.clientX;
    setDragOffset(0);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    setDragOffset(Math.max(-60, Math.min(60, delta * 0.25)));
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setDragOffset(0);
    if (delta > 40) goPrev();
    else if (delta < -40) goNext();
  };

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredCards.length - 1));

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-5xl">
              FEATURED <span className="text-accent-copper">WORK</span>
            </h2>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-[#D97736] via-[#B96D42] to-[#96552F]" />
          </div>
        </Reveal>

        {/* Interactive Obsidian Copper Filter Controls */}
        <Reveal delayMs={60}>
          <div className="mb-12 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#303236] bg-[#111315]/90 p-2 backdrop-blur-md">
              {WORK_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                const count = categoryCounts.get(cat) ?? 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    className={`relative rounded-xl px-4 py-2.5 font-display text-xs font-semibold tracking-[0.12em] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#F4F1EB]'
                        : 'text-[#A5A5A5] hover:text-[#F4F1EB]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterBg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl border border-[#B96D42]/70 bg-[#17191C] shadow-[0_0_16px_rgba(217,119,54,0.12)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{cat}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                          isActive
                            ? 'bg-[#D97736]/20 text-[#D97736]'
                            : 'bg-[#08090A]/70 text-[#A5A5A5]'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterUnderline"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#D97736] to-[#B96D42]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 3D Cover Flow Carousel Stage */}
        <div
          ref={stageRef}
          tabIndex={0}
          aria-label="Projects 3D Cover Flow Carousel"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
            setDragOffset(0);
          }}
          className="relative mx-auto h-[470px] w-full cursor-grab select-none touch-pan-y focus:outline-none active:cursor-grabbing sm:h-[510px] md:h-[530px]"
          style={{ perspective: '1400px' }}
        >
          {/* Flanking Left / Right Arrow Buttons (Desktop & Tablet) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="absolute left-2 top-1/2 z-40 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#303236] bg-[#111315]/90 text-[#F4F1EB] shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#B96D42] hover:text-[#D97736] md:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="absolute right-2 top-1/2 z-40 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#303236] bg-[#111315]/90 text-[#F4F1EB] shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#B96D42] hover:text-[#D97736] md:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="relative h-full w-full transition-transform duration-150 ease-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translateX(${dragOffset}px)`,
            }}
          >
            {filteredCards.map((card, idx) => (
              <CoverFlowCard
                key={`${activeCategory}-${card.id}`}
                card={card}
                offset={idx - safeIndex}
                isMobile={isMobile}
                onFocus={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>

        {/* Carousel Controls: Arrows + Pagination Dots + Counter */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#303236] bg-[#17191C] text-[#F4F1EB] transition-all duration-200 hover:border-[#B96D42] hover:text-[#D97736]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {filteredCards.map((card, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${card.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-[#D97736]'
                      : 'w-2 bg-[#303236] hover:bg-[#B96D42]/60'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#303236] bg-[#17191C] text-[#F4F1EB] transition-all duration-200 hover:border-[#B96D42] hover:text-[#D97736]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <span className="ml-2 font-mono text-xs tracking-widest text-[#A5A5A5]">
            {String(safeIndex + 1).padStart(2, '0')} /{' '}
            {String(filteredCards.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
