import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'HOME', href: '#hero', id: 'hero' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export function SignatureAPLogo({ compact = false }: { compact?: boolean }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 30, gy: 20, hover: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 14,
      ry: (nx - 0.5) * 16,
      gx: nx * 100,
      gy: ny * 100,
      hover: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 30, gy: 20, hover: false });
  };

  const aPath = 'M14 54L36.5 11L53 54H45.2L36.2 27.2L23.2 54H14Z';
  const pPath =
    'M43.2 14.5H58.5C66.8 14.5 71.8 19.2 71.8 26.5C71.8 33.8 66.8 38.5 58.5 38.5H31.5L34.8 32.8H57.6C62.2 32.8 65.2 30.3 65.2 26.5C65.2 22.7 62.2 20.2 57.6 20.2H46.2L43.2 14.5Z';

  return (
    <motion.div
      whileTap={{ scale: 0.94 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(500px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group relative flex items-center transition-transform duration-200 ease-out"
    >
      <svg
        viewBox="0 0 88 64"
        className={`${
          compact ? 'h-9 w-12' : 'h-10 w-14 sm:h-11 sm:w-16'
        } transition-all duration-300 ${
          tilt.hover ? 'drop-shadow-[0_0_12px_rgba(217,119,54,0.42)]' : ''
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Brushed Metallic Copper Gradient */}
          <linearGradient
            id="sigCopperBody"
            x1={`${tilt.gx * 0.4}%`}
            y1={`${tilt.gy * 0.4}%`}
            x2="95%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F4F1EB" />
            <stop offset="24%" stopColor="#D97736" />
            <stop offset="64%" stopColor="#B96D42" />
            <stop offset="100%" stopColor="#96552F" />
          </linearGradient>

          {/* Subtle brushed metal micro-grain */}
          <pattern id="brushedMetal" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#F4F1EB" strokeOpacity="0.06" strokeWidth="0.6" />
          </pattern>

          <linearGradient id="sigBevelEdge" x1="10" y1="10" x2="76" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4F1EB" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#D97736" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#96552F" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id="orbitMetal" x1="6" y1="50" x2="82" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D97736" />
            <stop offset="38%" stopColor="#F4F1EB" />
            <stop offset="72%" stopColor="#B96D42" />
            <stop offset="100%" stopColor="#96552F" />
          </linearGradient>

          <linearGradient id="sigSweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F4F1EB" stopOpacity="0" />
            <stop offset="50%" stopColor="#F4F1EB" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F4F1EB" stopOpacity="0" />
          </linearGradient>

          <clipPath id="sigMonogramClip">
            <path d={aPath} />
            <path d={pPath} />
          </clipPath>
        </defs>

        {/* 3D Extrusion Bevel Depth */}
        <g transform="translate(1.8, 2.1)" opacity="0.82">
          <path d={aPath} fill="#5e3319" />
          <path d={pPath} fill="#5e3319" />
        </g>

        {/* Assembling A Structure */}
        <motion.path
          initial={{ opacity: 0, x: -9, y: 7 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          d={aPath}
          fill="url(#sigCopperBody)"
          stroke="url(#sigBevelEdge)"
          strokeWidth="0.85"
        />

        {/* Assembling Interlocked P Structure */}
        <motion.path
          initial={{ opacity: 0, x: 9, y: -7 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          d={pPath}
          fill="url(#sigCopperBody)"
          stroke="url(#sigBevelEdge)"
          strokeWidth="0.85"
        />

        {/* Brushed metal texture overlay */}
        <g clipPath="url(#sigMonogramClip)">
          <rect x="0" y="0" width="88" height="64" fill="url(#brushedMetal)" />
          <motion.rect
            initial={{ x: -34 }}
            animate={{ x: 105 }}
            transition={{ duration: 1.15, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            y="-10"
            width="20"
            height="84"
            transform="skewX(-22)"
            fill="url(#sigSweep)"
          />
        </g>

        {/* Sweeping Orbital Metallic Curve */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          d="M7 49C21 35 47 25 81 18"
          stroke="url(#orbitMetal)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Subtle secondary orbital arc */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          d="M16 20C28 8 56 6 76 22"
          stroke="#B96D42"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      const sections = [
        'hero',
        'about',
        'projects',
        'skills',
        'certifications',
        'applied-skills',
        'social',
        'contact',
      ];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const isCertsActive =
    activeSection === 'certifications' || activeSection === 'applied-skills';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#303236]/75 bg-[#08090A]/82 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          {/* Signature Interlocking AP Monogram */}
          <a href="#hero" onClick={handleNavClick} aria-label="Home">
            <SignatureAPLogo />
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    className={`relative py-2 font-display text-[11px] font-semibold tracking-[0.18em] transition-colors duration-200 ${
                      isActive
                        ? 'text-[#D97736]'
                        : 'text-[#A5A5A5] hover:text-[#F4F1EB]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#D97736] to-[#B96D42]"
                      />
                    )}
                  </a>
                </li>
              );
            })}

            {/* Certifications Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`relative flex items-center gap-1.5 py-2 font-display text-[11px] font-semibold tracking-[0.18em] transition-colors duration-200 ${
                  isCertsActive
                    ? 'text-[#D97736]'
                    : 'text-[#A5A5A5] hover:text-[#F4F1EB]'
                }`}
              >
                <span>CERTIFICATIONS</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#D97736]' : ''
                  }`}
                />
                {isCertsActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#D97736] to-[#B96D42]"
                  />
                )}
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full pt-2.5"
                  >
                    <div className="w-60 rounded-xl border border-[#303236] bg-[#111315]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                      <a
                        href="#certifications"
                        onClick={handleNavClick}
                        className="block rounded-lg px-3.5 py-2.5 text-xs font-medium tracking-wide text-[#F4F1EB] transition-colors hover:bg-[#D97736]/15 hover:text-[#D97736]"
                      >
                        Professional Certifications
                      </a>
                      <a
                        href="#applied-skills"
                        onClick={handleNavClick}
                        className="block rounded-lg px-3.5 py-2.5 text-xs font-medium tracking-wide text-[#F4F1EB] transition-colors hover:bg-[#D97736]/15 hover:text-[#D97736]"
                      >
                        Microsoft Applied Skills
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          </ul>

          {/* Right: Subtle Studio Availability + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97736]" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#A5A5A5]">
                AVAILABLE
              </span>
            </div>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#303236] bg-[#111315]/80 text-[#F4F1EB] transition-colors hover:border-[#B96D42] hover:text-[#D97736] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Subtle Hairline Scroll Progress */}
        <div className="h-[1px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#D97736] to-[#B96D42] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Smooth Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#08090A]/96 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-center gap-3 px-8 pt-20">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`rounded-xl border px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] transition-colors ${
                    activeSection === item.id
                      ? 'border-[#D97736] bg-[#17191C] text-[#D97736]'
                      : 'border-[#303236] bg-[#111315] text-[#F4F1EB] hover:border-[#B96D42] hover:text-[#D97736]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#certifications"
                onClick={handleNavClick}
                className="rounded-xl border border-[#303236] bg-[#111315] px-5 py-3.5 font-display text-xs font-semibold tracking-[0.14em] text-[#F4F1EB] transition-colors hover:border-[#B96D42] hover:text-[#D97736]"
              >
                Professional Certifications
              </a>
              <a
                href="#applied-skills"
                onClick={handleNavClick}
                className="rounded-xl border border-[#303236] bg-[#111315] px-5 py-3.5 font-display text-xs font-semibold tracking-[0.14em] text-[#A5A5A5] transition-colors hover:border-[#B96D42] hover:text-[#D97736]"
              >
                Microsoft Applied Skills
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
