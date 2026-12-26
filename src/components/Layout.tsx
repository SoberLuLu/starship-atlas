import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { MEDIA_PHOTOS } from '../data/mediaManifest';
import { EASE_APPLE, SPRING_CONTROL } from './MotionPrimitives';

export interface NavRoute {
  path: string;
  code: string;
  label: string;
  en: string;
  subtitle: string;
  photo: string;
  objectPosition?: string;
}

export const NAV_ROUTES: NavRoute[] = [
  {
    path: '/',
    code: '01',
    label: '总览',
    en: 'OVERVIEW',
    subtitle: '完全复用重型航天系统全息纵览',
    photo: MEDIA_PHOTOS.starshipLaunch.src,
    objectPosition: MEDIA_PHOTOS.starshipLaunch.objectPosition,
  },
  {
    path: '/starship',
    code: '02',
    label: '星舰',
    en: 'STARSHIP V3',
    subtitle: '124.4 米不锈钢全箭解剖与筷子捕获',
    photo: MEDIA_PHOTOS.boosterCatch.src,
    objectPosition: MEDIA_PHOTOS.boosterCatch.objectPosition,
  },
  {
    path: '/raptor',
    code: '03',
    label: '猛禽',
    en: 'RAPTOR 3',
    subtitle: '350 bar 全流量分级燃烧与 33+6 阵列',
    photo: MEDIA_PHOTOS.raptorFire.src,
    objectPosition: MEDIA_PHOTOS.raptorFire.objectPosition,
  },
  {
    path: '/starlink',
    code: '04',
    label: '星链',
    en: 'STARLINK V3',
    subtitle: '单星 1 Tbps 千兆天基激光骨干网',
    photo: MEDIA_PHOTOS.starlinkV3.src,
    objectPosition: MEDIA_PHOTOS.starlinkV3.objectPosition,
  },
  {
    path: '/missions',
    code: '05',
    label: '遥测',
    en: 'FLIGHTS & HUD',
    subtitle: 'IFT-01→16 档案、直播遥测与 17 飞窗口',
    photo: MEDIA_PHOTOS.reentryPlasma.src,
    objectPosition: MEDIA_PHOTOS.reentryPlasma.objectPosition,
  },
  {
    path: '/history',
    code: '06',
    label: '历程',
    en: 'EVOLUTION',
    subtitle: '2016–2026 · 从水塔到轨道双回收',
    photo: MEDIA_PHOTOS.orbitalArc.src,
    objectPosition: MEDIA_PHOTOS.orbitalArc.objectPosition,
  },
];

/**
 * Minimalist Floating Aerospace Top Bar:
 * Transparent over 100vh hero, transitions smoothly to frosted obsidian glass on scroll.
 */
export const Navbar: React.FC = () => {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 36;
    if (nextScrolled !== scrolled) {
      setScrolled(nextScrolled);
    }
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#050508]/82 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-[#050508]/75 via-[#050508]/25 to-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6">
          {/* Brand Monogram */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex min-h-[44px] shrink-0 items-center gap-3 whitespace-nowrap rounded-[12px] pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors group-hover:border-[#7DD3FC]/45">
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
                <path
                  d="M12 2.5C14.8 5.2 16 9.5 16 14.5L18.5 18.2L15.2 17.5L12 21.5L8.8 17.5L5.5 18.2L8 14.5C8 9.5 9.2 5.2 12 2.5Z"
                  stroke="#FAFAFA"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="11" r="1.5" fill="#7DD3FC" />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[13.5px] font-semibold tracking-[0.18em] text-white">
                STARSHIP ATLAS
              </span>
              <span className="font-mono-tech mt-1 text-[10px] tracking-[0.2em] text-white/50">
                IFT-X // BLK 03
              </span>
            </div>
          </Link>

          {/* Desktop Numbered Aerospace Pill Bar */}
          <nav
            aria-label="主导航"
            className="hidden shrink-0 items-center gap-0.5 rounded-[16px] border border-white/[0.09] bg-[#0B0D14]/70 p-1 backdrop-blur-md lg:flex xl:gap-1"
          >
            {NAV_ROUTES.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[12px] px-2.5 text-[13px] font-medium transition-colors xl:gap-2 xl:px-3.5 ${
                    active ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 z-0 rounded-[12px] border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span
                    className={`font-mono-tech relative z-10 text-[11px] tracking-[0.06em] ${
                      active ? 'text-[#7DD3FC]' : 'text-white/40'
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="relative z-10 tracking-[0.02em]">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Live FLT 17 Pill + 44x44 Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to="/missions"
              className="hidden min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#7DD3FC]/30 bg-[#050508]/60 px-3.5 text-[11.5px] font-medium text-[#E0F2FE] backdrop-blur-md transition-colors hover:border-[#7DD3FC]/60 hover:bg-[#7DD3FC]/15 sm:inline-flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7DD3FC] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7DD3FC]" />
              </span>
              <span className="font-mono-tech tracking-[0.14em]">FLT 17</span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? '关闭菜单' : '打开导航菜单'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/15 bg-[#0B0D14]/80 text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Laser Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[#7DD3FC] via-[#C084FC] to-[#7DD3FC]"
        />
      </header>

      {/* Dramatic Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="全局导航菜单"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.24, ease: EASE_APPLE } }}
            exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_APPLE } }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050508]/97 px-6 pb-8 pt-4 backdrop-blur-2xl lg:hidden"
            style={{
              paddingTop: 'max(1rem, env(safe-area-inset-top))',
              paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
            }}
          >
            <div className="cinema-grain pointer-events-none absolute inset-0" />

            {/* Overlay Top Bar */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="editorial-kicker text-[#7DD3FC]">NAVIGATION // SECTORS</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="关闭导航菜单"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.12]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Oversized Numbered Chapter Links */}
            <nav
              aria-label="移动端主导航"
              className="relative z-10 my-4 flex flex-1 flex-col justify-center divide-y divide-white/[0.08] overflow-y-auto"
            >
              {NAV_ROUTES.map((item, idx) => {
                const active = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.34,
                        delay: prefersReduced ? 0 : idx * 0.045,
                        ease: EASE_APPLE,
                      },
                    }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className="group flex min-h-[60px] items-center justify-between py-3"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono-tech text-[14px] tracking-[0.14em] ${
                            active ? 'text-[#7DD3FC]' : 'text-white/35'
                          }`}
                        >
                          {item.code}
                        </span>
                        <div>
                          <div
                            className={`text-[24px] font-semibold leading-none tracking-[-0.03em] sm:text-[28px] ${
                              active ? 'text-white' : 'text-white/75 group-hover:text-white'
                            }`}
                          >
                            {item.label}
                          </div>
                          <div className="font-mono-tech mt-1 text-[11px] tracking-[0.18em] text-white/40">
                            {item.en}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                          active
                            ? 'border-[#7DD3FC]/50 bg-[#7DD3FC]/15 text-[#7DD3FC]'
                            : 'border-white/10 text-white/50 group-hover:border-white/30 group-hover:text-white'
                        }`}
                      >
                        <ArrowRight className="h-4.5 w-4.5" />
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Mission Callout */}
            <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#7DD3FC]" />
                <span className="font-mono-tech text-[12px] tracking-[0.14em] text-white/80">
                  FLT 17 · LC-39A
                </span>
              </div>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-white/40">
                STARSHIP ATLAS
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/**
 * Full-Bleed Photographic Next-Chapter Cinema Portal + Minimal Single-Line Credit Bar.
 */
export const ChapterFooter: React.FC = () => {
  const location = useLocation();
  const currentIdx = NAV_ROUTES.findIndex((r) => r.path === location.pathname);
  const nextRoute = NAV_ROUTES[(currentIdx + 1) % NAV_ROUTES.length];

  return (
    <footer className="relative mt-24 border-t border-white/[0.08] bg-[#040407]">
      {/* Full-Bleed Photographic Next-Chapter Cinema Portal */}
      <Link
        to={nextRoute.path}
        className="group relative block min-h-[340px] w-full overflow-hidden sm:min-h-[420px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7DD3FC]"
      >
        <img
          src={nextRoute.photo}
          alt={`${nextRoute.code} ${nextRoute.label}`}
          loading="lazy"
          style={{ objectPosition: nextRoute.objectPosition || '50% 50%' }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.045]"
        />

        {/* Editorial Dark Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050508]/95 via-[#050508]/75 to-[#050508]/45 transition-opacity duration-500 group-hover:opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#040407] via-transparent to-[#050508]/60"
        />
        <div aria-hidden="true" className="cinema-grain absolute inset-0" />

        {/* Foreground Portal Typography */}
        <div className="relative z-10 mx-auto flex min-h-[340px] max-w-[1280px] flex-col justify-between px-4 py-12 sm:min-h-[420px] sm:flex-row sm:items-end sm:px-6 sm:py-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="editorial-kicker text-[#7DD3FC]">
                NEXT CHAPTER // {nextRoute.code}
              </span>
              <span className="h-[1px] w-8 bg-white/25" />
              <span className="editorial-kicker text-white/60">{nextRoute.en}</span>
            </div>

            <div className="flex items-baseline gap-4 sm:gap-6">
              <span className="font-mono-tech text-[clamp(3rem,7.5vw,5.5rem)] font-bold leading-none tracking-[-0.05em] text-white/20 transition-colors duration-500 group-hover:text-[#7DD3FC]/40">
                {nextRoute.code}
              </span>
              <h2 className="text-titanium text-[clamp(2.4rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.04em]">
                {nextRoute.label}
              </h2>
            </div>

            <p className="max-w-[44ch] text-[15px] text-[#C4C4CE] sm:text-[16px]">
              {nextRoute.subtitle}
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3 sm:mt-0">
            <span className="editorial-kicker hidden text-white/65 transition-colors group-hover:text-white sm:inline">
              ENTER SECTOR
            </span>
            <span className="hud-glass flex h-14 w-14 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:translate-x-2 group-hover:border-[#7DD3FC]/60 group-hover:text-[#7DD3FC]">
              <ArrowRight className="h-6 w-6" />
            </span>
          </div>
        </div>
      </Link>

      {/* Ultra-Clean Minimal Single-Line Credit Bar */}
      <div className="border-t border-white/[0.07] bg-[#040407]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 py-5 text-[12px] text-[#8A8A98] sm:flex-row sm:items-center sm:px-6">
          <div className="font-mono-tech flex flex-wrap items-center gap-3 tracking-[0.08em]">
            <span className="font-medium text-white/85">STARSHIP ATLAS // IFT-X</span>
            <span className="text-white/20">/</span>
            <span>FLIGHT 16 ARCHIVE · DEC 2026</span>
          </div>

          <nav aria-label="页脚章节导航" className="flex flex-wrap items-center gap-5">
            {NAV_ROUTES.map((r) => (
              <Link
                key={r.path}
                to={r.path}
                className={`font-mono-tech inline-flex min-h-[32px] items-center gap-1.5 text-[12px] tracking-[0.06em] transition-colors hover:text-white ${
                  location.pathname === r.path ? 'text-[#7DD3FC]' : 'text-[#8A8A98]'
                }`}
              >
                <span className="text-white/35">{r.code}</span>
                <span>{r.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
