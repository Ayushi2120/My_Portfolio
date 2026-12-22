import { useEffect, useRef } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import type {
  CertificationItem,
  ProjectItem,
  ShowcaseMediaItem,
} from '../data/portfolioData';

export function ProjectModal({
  project,
  onClose,
  onWatchDemo,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onWatchDemo: (videoUrl: string) => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#08090A]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel hud-corners relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-[#303236] p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-[#303236] bg-[#111315] text-[#A5A5A5] transition-colors hover:border-[#B96D42] hover:text-[#F4F1EB]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="font-display text-2xl font-extrabold tracking-wider text-[#F4F1EB] sm:text-3xl">
          {project.modalTitle}
        </h2>
        <p className="mt-2 font-mono text-sm italic text-[#D97736]">
          {project.modalTagline}
        </p>

        <div className="mt-7">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#A5A5A5]">
            Key Features
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.keyFeatures.map((feat) => (
              <li
                key={feat}
                className="flex items-center gap-2.5 rounded-xl border border-[#303236] bg-[#111315] px-3.5 py-2.5 text-sm text-[#F4F1EB]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97736]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#A5A5A5]">
            Technology Stack
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.modalTechStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#303236] bg-[#111315] px-3 py-1.5 font-mono text-xs text-[#D97736]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#303236] pt-6">
          <button
            type="button"
            onClick={() => onWatchDemo(project.demoVideo)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D97736] px-6 py-3 font-display text-xs font-bold tracking-[0.14em] text-[#08090A] transition-all hover:bg-[#B96D42]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>WATCH DEMO</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#B96D42]/60 bg-[#111315] px-6 py-3 font-display text-xs font-bold tracking-[0.14em] text-[#F4F1EB] transition-all hover:border-[#D97736] hover:text-[#D97736]"
          >
            <span>GITHUB</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function DemoModal({
  videoUrl,
  onClose,
}: {
  videoUrl: string | null;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoUrl) return;
    if (videoRef.current) {
      videoRef.current.volume = 0.2;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoUrl, onClose]);

  if (!videoUrl) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#08090A]/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-3xl border-[#303236] p-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-[#303236] bg-[#111315] text-[#F4F1EB] transition-colors hover:border-[#D97736]"
        >
          <X className="h-4 w-4" />
        </button>

        <video
          ref={videoRef}
          src={videoUrl}
          controls
          autoPlay
          className="max-h-[80vh] w-full rounded-2xl bg-black"
        />
      </div>
    </div>
  );
}

export function ReelMediaModal({
  item,
  onClose,
}: {
  item: ShowcaseMediaItem | null;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!item) return;
    if (videoRef.current) {
      videoRef.current.volume = 0.2;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#08090A]/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel hud-corners relative w-full max-w-4xl overflow-hidden rounded-3xl border-[#303236] p-4 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-sm font-bold text-[#F4F1EB] sm:text-base">
              {item.label}
            </h3>
            <p className="font-mono text-xs text-[#D97736]">{item.category}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#303236] bg-[#111315] text-[#F4F1EB] transition-colors hover:border-[#D97736]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {item.type === 'video' ? (
          <video
            ref={videoRef}
            src={item.src}
            controls
            autoPlay
            className="max-h-[64vh] w-full rounded-2xl bg-black"
          />
        ) : (
          <img
            src={item.src}
            alt={item.label}
            className="mx-auto max-h-[64vh] w-auto rounded-2xl object-contain"
          />
        )}

        <div className="mt-4 flex flex-col gap-3 border-t border-[#303236] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs leading-relaxed text-[#A5A5A5] sm:text-sm">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[#303236] bg-[#111315] px-2 py-0.5 font-mono text-[10px] text-[#A5A5A5]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D97736] px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#08090A] transition-colors hover:bg-[#B96D42]"
              >
                <span>LIVE</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B96D42]/60 bg-[#111315] px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#F4F1EB] transition-colors hover:border-[#D97736] hover:text-[#D97736]"
              >
                <span>GITHUB</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificateModal({
  item,
  onClose,
}: {
  item: CertificationItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const isPdf = item.isPdf || item.assetPath.toLowerCase().endsWith('.pdf');

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#08090A]/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-[#303236] p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate font-display text-sm font-bold text-[#F4F1EB] sm:text-base">
              {item.title}
            </h3>
            <p className="text-xs text-[#A5A5A5]">{item.issuer}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#303236] bg-[#111315] text-[#A5A5A5] transition-colors hover:border-[#D97736] hover:text-[#F4F1EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black/50">
          {isPdf ? (
            <embed
              src={item.assetPath}
              type="application/pdf"
              className="h-[72vh] w-full rounded-xl"
            />
          ) : (
            <img
              src={item.assetPath}
              alt={item.title}
              className="max-h-[75vh] w-auto rounded-xl object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({
  open,
  resumePath,
  onClose,
}: {
  open: boolean;
  resumePath: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#08090A]/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel relative flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-[#303236] p-4 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-display text-sm font-bold tracking-wider text-[#F4F1EB]">
            RESUME
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#303236] bg-[#111315] text-[#A5A5A5] transition-colors hover:border-[#D97736] hover:text-[#F4F1EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <embed
          src={`${resumePath}#zoom=57`}
          type="application/pdf"
          className="h-full w-full flex-1 rounded-2xl bg-white"
        />
      </div>
    </div>
  );
}
