import { useMemo, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Image as ImageIcon, Play } from 'lucide-react';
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

function UnifiedProjectCard({
  card,
  index,
}: {
  card: UnifiedCardData;
  index: number;
}) {
  const [spotlight, setSpotlight] = useState({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setSpotlight({
      x: nx * 100,
      y: ny * 100,
      rx: (0.5 - ny) * 6,
      ry: (nx - 0.5) * 7,
      active: true,
    });
  };

  const handleEnter = () => {
    setHovered(true);
    videoRef.current?.play().catch(() => { });
  };

  const handleLeave = () => {
    setHovered(false);
    setSpotlight({ x: 50, y: 50, rx: 0, ry: 0, active: false });
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = Number(card.seekTime) || 0.5;
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{
        duration: 0.38,
        delay: (index % 4) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${spotlight.rx}deg) rotateY(${spotlight.ry}deg)`,
      }}
      className="glass-panel glass-panel-hover interactive-card group relative flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 ease-out"
    >
      {/* Subtle copper cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spotlight.x}% ${spotlight.y}%, rgba(217, 119, 54, 0.11), transparent 60%)`,
        }}
      />

      {/* Uniform 16:9 Media Preview */}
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

        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md border border-[#303236] bg-[#08090A]/80 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#F4F1EB] backdrop-blur-md">
          <span
            className={`h-1.5 w-1.5 rounded-full ${hovered && card.mediaType === 'video'
              ? 'animate-ping bg-[#D97736]'
              : 'bg-[#B96D42]'
              }`}
          />
          <span>
            {card.mediaType === 'video' ? (hovered ? 'PLAYING' : 'VIDEO') : 'IMAGE'}
          </span>
        </div>

        <button
          type="button"
          onClick={card.onViewMore}
          aria-label={`Preview ${card.title}`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#303236] bg-[#08090A]/80 text-[#D97736] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#B96D42]"
        >
          {card.mediaType === 'video' ? (
            <Play className="h-3.5 w-3.5 fill-current" />
          ) : (
            <ImageIcon className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Uniform Card Body */}
      <div className="relative z-10 flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 font-display text-base font-bold tracking-wide text-[#F4F1EB] transition-colors group-hover:text-[#D97736]">
          {card.title}
        </h3>
        <p className="mt-1 line-clamp-1 font-mono text-[11px] font-medium tracking-wider text-[#D97736]">
          {card.category}
        </p>
        <p className="mt-3 line-clamp-3 min-h-[3.75rem] text-xs leading-relaxed text-[#A5A5A5] sm:text-[13px]">
          {card.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {card.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-[#303236] bg-[#111315] px-2 py-0.5 font-mono text-[10px] text-[#A5A5A5]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
          <div className="flex items-center gap-1.5">
            {card.liveUrl && (
              <a
                href={card.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-[#B96D42]/60 bg-[#D97736]/15 px-2.5 py-2 font-display text-[10px] font-bold tracking-wider text-[#D97736] transition-all duration-200 hover:bg-[#D97736] hover:text-[#08090A]"
              >
                <ExternalLink className="h-3 w-3" />
                <span>LIVE</span>
              </a>
            )}
            {card.githubUrl && (
              <a
                href={card.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-[#303236] bg-[#111315] px-2.5 py-2 font-display text-[10px] font-semibold tracking-wider text-[#F4F1EB] transition-all duration-200 hover:border-[#B96D42] hover:text-[#D97736]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={card.onViewMore}
            className="inline-flex items-center gap-1 rounded-xl border border-[#B96D42]/60 bg-[#111315] px-3 py-2 font-display text-[10px] font-bold tracking-[0.12em] text-[#F4F1EB] transition-all duration-200 hover:border-[#D97736] hover:bg-[#D97736] hover:text-[#08090A]"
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

  return (
    <section id="projects" className="relative py-24 sm:py-32">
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
                    onClick={() => setActiveCategory(cat)}
                    className={`relative rounded-xl px-4 py-2.5 font-display text-xs font-semibold tracking-[0.12em] transition-colors duration-200 ${isActive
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
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${isActive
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

        {/* Unified 4-Column Uniform Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredCards.map((card, idx) => (
              <UnifiedProjectCard
                key={card.id}
                card={card}
                index={idx}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
