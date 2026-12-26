import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import {
  CINEMA_REEL,
  CinemaReelItem,
  MEDIA_PHOTOS,
  MEDIA_VIDEOS,
} from '../data/mediaManifest';
import { HERO_PILLARS } from '../data/starshipData';
import { LiveCountdownBanner } from '../components/LiveCountdownBanner';
import {
  BlurText,
  CinemaMediaPlate,
  CinemaVideoStage,
  CountUpMetric,
  EASE_APPLE,
  MediaLightbox,
  MediaLightboxItem,
  MovingBorderButton,
  PageTransition,
  RevealSection,
  SPRING_CONTROL,
  Spotlight,
  TiltShowcaseCard,
} from '../components/MotionPrimitives';

type ReelCategory = 'ALL' | 'LAUNCH' | 'CATCH' | 'RAPTOR' | 'ORBIT';

const REEL_FILTERS: { id: ReelCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL' },
  { id: 'LAUNCH', label: 'LAUNCH' },
  { id: 'CATCH', label: 'CATCH' },
  { id: 'RAPTOR', label: 'RAPTOR' },
  { id: 'ORBIT', label: 'ORBIT' },
];

const REEL_CATEGORY_MAP: Record<string, ReelCategory[]> = {
  'reel-f16-launch-video': ['LAUNCH'],
  'reel-booster-catch-video': ['CATCH'],
  'reel-flight11-liftoff': ['LAUNCH'],
  'reel-raptor-33-ignition': ['RAPTOR', 'LAUNCH'],
  'reel-raptor3-mcgregor': ['RAPTOR'],
  'reel-flight7-chopsticks': ['CATCH'],
  'reel-flight15-ship-catch': ['CATCH'],
  'reel-flight8-hotstage': ['ORBIT'],
  'reel-flight13-orbit': ['ORBIT'],
  'reel-flight11-plasma': ['ORBIT'],
  'reel-starlink-deploy': ['ORBIT'],
  'reel-b19-static-fire': ['RAPTOR', 'LAUNCH'],
};

export const HomePage: React.FC = () => {
  const [reelFilter, setReelFilter] = useState<ReelCategory>('ALL');
  const [lightboxItem, setLightboxItem] = useState<MediaLightboxItem | null>(null);

  const filteredReel = useMemo(() => {
    if (reelFilter === 'ALL') return CINEMA_REEL;
    return CINEMA_REEL.filter((item) =>
      REEL_CATEGORY_MAP[item.id]?.includes(reelFilter)
    );
  }, [reelFilter]);

  const openReelLightbox = (item: CinemaReelItem) => {
    setLightboxItem({
      src: item.posterSrc || item.src,
      videoSrc: item.videoSrc,
      title: `${item.title} · ${item.enTitle}`,
      tag: item.tag,
      credit: item.credit,
    });
  };

  return (
    <PageTransition chapterCode="01" chapterLabel="STARSHIP OVERVIEW">
      {/* ================================================================
          BAND 1: 100VH FULL-BLEED REAL FLIGHT 16 VIDEO HERO
         ================================================================ */}
      <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#050508]">
        {/* Main Full-Bleed Cinema Video Stage */}
        <div className="relative flex flex-1 flex-col justify-end overflow-hidden pt-28 pb-12 sm:pb-16">
          <CinemaVideoStage
            videoSrc={MEDIA_VIDEOS.heroStarship?.src}
            posterSrc={MEDIA_PHOTOS.heroPoster.src}
            alt={MEDIA_PHOTOS.heroPoster.alt}
            showControls={true}
            className="!absolute inset-0 h-full w-full"
            imgClassName="object-[50%_45%]"
            overlayClassName="bg-gradient-to-t from-[#050508] via-[#050508]/35 to-[#050508]/55"
          />

          {/* Asymmetric Left Editorial Scrim for Crisp Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050508]/92 via-[#050508]/45 to-transparent"
          />

          {/* Single Atmospheric Light Source per Hero Viewport */}
          <Spotlight accent="cyan" className="z-[2]" />

          {/* Asymmetric Bottom-Left Editorial Lockup */}
          <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="pointer-events-auto max-w-[780px] space-y-6 pr-14 sm:pr-0">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_APPLE }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-2 w-2 rounded-full bg-[#7DD3FC] shadow-[0_0_12px_#7DD3FC]" />
                <span className="editorial-kicker text-[#E4E4E7]">
                  BLOCK 3 (V3) · FLIGHT 16 DOUBLE CATCH
                </span>
              </motion.div>

              <div className="space-y-4">
                <BlurText
                  text="STARSHIP · 星舰"
                  className="display-hero text-titanium"
                />
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2, ease: EASE_APPLE }}
                  className="max-w-[46ch] text-[16px] font-normal tracking-[-0.01em] text-[#D4D4DC] sm:text-[20px]"
                >
                  人类史上首个全箭两级塔架复用星际运载系统
                </motion.p>
              </div>

              {/* Single MovingBorderButton Primary CTA + Minimal Ghost Trigger */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE_APPLE }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MovingBorderButton to="/starship">
                  <span>进入星舰系统</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </MovingBorderButton>

                <Link
                  to="/missions"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[16px] border border-white/15 bg-white/[0.04] px-5 text-[14.5px] font-medium text-[#E4E4E7] backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-[#7DD3FC]" />
                  <span>16 飞直播遥测</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Razor-Thin Hairline Telemetry Strip (Transparent HUD, Zero Clunky Boxes) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38, ease: EASE_APPLE }}
          className="relative z-10 border-y border-white/[0.09] bg-[#050508]/80 backdrop-blur-xl"
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-2 gap-px bg-white/[0.08] lg:grid-cols-4">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between bg-[#050508] px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="editorial-kicker text-[10px] text-white/45">
                    {pillar.code} // {pillar.en}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-mono-tech text-[22px] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[28px] lg:text-[32px]">
                    <CountUpMetric
                      value={pillar.numericValue}
                      decimals={pillar.decimals}
                      suffix={pillar.suffix}
                    />
                  </span>
                  {pillar.unitTag && (
                    <span className="font-mono-tech text-[11px] font-medium tracking-[0.14em] text-[#7DD3FC] sm:text-[12.5px]">
                      {pillar.unitTag}
                    </span>
                  )}
                </div>
                <span className="mt-1.5 text-[12px] text-[#8A8A98]">
                  {pillar.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          BAND 2: BOLD EDITORIAL FULL-WIDTH CHAPTER PORTALS
         ================================================================ */}
      <RevealSection className="pt-16 sm:pt-24">
        {/* Portal 02 // STARSHIP & CATCH — Colossal Edge-to-Edge Live Drone Video Stage */}
        <Link
          to="/starship"
          aria-label="进入 02 STARSHIP & CATCH 筷子凌空捕获"
          className="group relative block min-h-[520px] w-full overflow-hidden border-y border-white/[0.08] bg-[#050508] sm:min-h-[640px] lg:min-h-[74vh] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7DD3FC]"
        >
          <CinemaVideoStage
            videoSrc={MEDIA_VIDEOS.starshipFlight?.src}
            posterSrc={MEDIA_PHOTOS.boosterCatch.src}
            alt={MEDIA_PHOTOS.boosterCatch.alt}
            className="!absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.025]"
            overlayClassName="bg-gradient-to-t from-[#050508] via-[#050508]/25 to-[#050508]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050508]/90 via-[#050508]/35 to-transparent"
          />

          <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1380px] flex-col justify-between px-4 py-10 sm:min-h-[640px] sm:px-6 sm:py-14 lg:min-h-[74vh] lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <span className="hud-glass editorial-kicker inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[#7DD3FC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" />
                02 // STARSHIP &amp; CATCH
              </span>
              <span className="editorial-kicker hidden text-white/55 sm:inline">
                DRONE AERIAL · REAL FOOTAGE
              </span>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <h2 className="display-section text-titanium text-[clamp(2.5rem,6vw,5.2rem)] font-bold">
                  筷子凌空捕获
                </h2>
                <div className="font-mono-tech flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] tracking-[0.16em] text-[#D4D4DC] sm:text-[14.5px]">
                  <span>124.4 m</span>
                  <span className="text-white/25">·</span>
                  <span>OLP-2</span>
                  <span className="text-white/25">·</span>
                  <span className="text-[#7DD3FC]">B23 + S43</span>
                </div>
              </div>

              <span className="hud-glass inline-flex min-h-[48px] w-fit items-center gap-3 rounded-full px-5 text-[13px] font-medium tracking-[0.08em] text-white transition-all duration-300 group-hover:border-[#7DD3FC]/55 group-hover:text-[#7DD3FC]">
                <span className="font-mono-tech">EXPLORE V3</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </Link>

        {/* Asymmetric 12-Col Oversized Split: 03 // RAPTOR 3 (7 cols, TiltShowcaseCard) + 04 // STARLINK V3 (5 cols) */}
        <div className="mx-auto max-w-[1380px] px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Portal 03 // RAPTOR 3 — ONLY TiltShowcaseCard on HomePage */}
            <div className="lg:col-span-7">
              <TiltShowcaseCard className="h-full border-white/[0.09] !bg-[#040407]">
                <Link
                  to="/raptor"
                  aria-label="进入 03 RAPTOR 3 猛禽 3 代"
                  className="group relative flex min-h-[480px] flex-col justify-between overflow-hidden sm:min-h-[580px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C084FC]"
                >
                  <CinemaVideoStage
                    videoSrc={MEDIA_VIDEOS.raptorFire?.src}
                    posterSrc={MEDIA_PHOTOS.raptorHardware.src}
                    alt={MEDIA_PHOTOS.raptorHardware.alt}
                    className="!absolute inset-0 h-full w-full"
                    overlayClassName="bg-gradient-to-t from-[#050508] via-[#050508]/20 to-[#050508]/35"
                  />

                  {/* Top Row: Monospace Kicker + Real 33-Engine Plume Accent Frame */}
                  <div className="relative z-10 flex items-start justify-between gap-4 p-6 sm:p-8">
                    <span className="hud-glass editorial-kicker rounded-full px-3.5 py-1.5 text-[#C084FC]">
                      03 // RAPTOR 3
                    </span>

                    <div className="cinema-crosshair hidden w-[164px] overflow-hidden rounded-[12px] border border-white/15 bg-black shadow-2xl sm:block">
                      <img
                        src={MEDIA_PHOTOS.raptorFire.src}
                        alt={MEDIA_PHOTOS.raptorFire.alt}
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Bottom Editorial Lockup */}
                  <div className="relative z-10 flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end sm:p-8">
                    <div className="space-y-2.5">
                      <h2 className="display-section text-titanium">猛禽 3 代</h2>
                      <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] tracking-[0.14em] text-[#D4D4DC] sm:text-[13.5px]">
                        <span>350 BAR</span>
                        <span className="text-white/25">·</span>
                        <span>280+ TF</span>
                        <span className="text-white/25">·</span>
                        <span className="text-[#C084FC]">0 HEAT SHIELD</span>
                      </div>
                    </div>

                    <span className="hud-glass flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:border-[#C084FC]/60 group-hover:text-[#C084FC]">
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </TiltShowcaseCard>
            </div>

            {/* Portal 04 // STARLINK V3 — Full-Bleed Official 2560x1440 Monolith */}
            <div className="lg:col-span-5">
              <Link
                to="/starlink"
                aria-label="进入 04 STARLINK V3 星链 V3 骨干网"
                className="cinema-crosshair group relative flex min-h-[460px] h-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#06080E] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:min-h-[580px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
              >
                <img
                  src={MEDIA_PHOTOS.starlinkV3.src}
                  alt={MEDIA_PHOTOS.starlinkV3.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050508]/95 via-[#050508]/30 to-[#050508]/45"
                />
                <div aria-hidden="true" className="cinema-grain absolute inset-0" />

                <div className="relative z-10 p-6 sm:p-8">
                  <span className="hud-glass editorial-kicker inline-block rounded-full px-3.5 py-1.5 text-[#7DD3FC]">
                    04 // STARLINK V3
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div className="space-y-2.5">
                    <h2 className="display-section text-titanium">星链 V3 骨干网</h2>
                    <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] tracking-[0.14em] text-[#D4D4DC] sm:text-[13.5px]">
                      <span>1,000+ GBPS</span>
                      <span className="text-white/25">·</span>
                      <span className="text-[#7DD3FC]">60 TBPS / LAUNCH</span>
                    </div>
                  </div>

                  <span className="hud-glass flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:border-[#7DD3FC]/60 group-hover:text-[#7DD3FC]">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Portal 05 // FLIGHT 16 HUD — Full-Bleed Incandescent Reentry Plasma Stage */}
        <Link
          to="/missions"
          aria-label="进入 05 FLIGHT 16 HUD 16 飞实景遥测"
          className="group relative block min-h-[460px] w-full overflow-hidden border-y border-white/[0.08] bg-[#050508] sm:min-h-[560px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C084FC]"
        >
          <img
            src={MEDIA_PHOTOS.reentryPlasma.src}
            alt={MEDIA_PHOTOS.reentryPlasma.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#050508]/95 via-[#050508]/55 to-[#050508]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/45"
          />
          <div aria-hidden="true" className="cinema-grain absolute inset-0" />

          <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1380px] flex-col justify-between px-4 py-10 sm:min-h-[560px] sm:px-6 sm:py-14 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="hud-glass editorial-kicker rounded-full px-3.5 py-1.5 text-[#C084FC]">
                05 // FLIGHT 16 HUD
              </span>
              <div className="hud-glass font-mono-tech flex items-center gap-3 rounded-full px-4 py-1.5 text-[11px] tracking-[0.14em] text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C084FC]" />
                <span>MACH 25 · 1,420°C TPS · LIVE REPLAY</span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <h2 className="display-section text-titanium text-[clamp(2.4rem,5.5vw,4.8rem)] font-bold">
                  16 飞实景遥测
                </h2>
                <div className="font-mono-tech flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] tracking-[0.16em] text-[#D4D4DC] sm:text-[14.5px]">
                  <span>IFT-01 → IFT-16</span>
                  <span className="text-white/25">·</span>
                  <span>14 ORBITS</span>
                  <span className="text-white/25">·</span>
                  <span className="text-[#C084FC]">T+22:30 DOUBLE CATCH</span>
                </div>
              </div>

              <span className="hud-glass inline-flex min-h-[48px] w-fit items-center gap-3 rounded-full px-5 text-[13px] font-medium tracking-[0.08em] text-white transition-all duration-300 group-hover:border-[#C084FC]/60 group-hover:text-[#C084FC]">
                <span className="font-mono-tech">OPEN TELEMETRY</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </Link>

        {/* Portal 06 // EVOLUTION · 2016–2026 — Full-Bleed 5.5K SN15 Landing + Mk1 Inset */}
        <Link
          to="/history"
          aria-label="进入 06 EVOLUTION 十年进化 · 从水塔到双回收"
          className="group relative mt-5 block min-h-[460px] w-full overflow-hidden border-y border-white/[0.08] bg-[#050508] sm:min-h-[560px] lg:mt-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7DD3FC]"
        >
          <img
            src={MEDIA_PHOTOS.sn15Landing.src}
            alt={MEDIA_PHOTOS.sn15Landing.alt}
            loading="lazy"
            style={{ objectPosition: MEDIA_PHOTOS.sn15Landing.objectPosition }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#050508]/95 via-[#050508]/60 to-[#050508]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/45"
          />
          <div aria-hidden="true" className="cinema-grain absolute inset-0" />

          <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1380px] flex-col justify-between px-4 py-10 sm:min-h-[560px] sm:px-6 sm:py-14 lg:px-8">
            <div className="flex items-start justify-between gap-4">
              <span className="hud-glass editorial-kicker inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[#7DD3FC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" />
                06 // EVOLUTION · 2016–2026
              </span>

              <div className="cinema-crosshair hidden w-[176px] overflow-hidden rounded-[12px] border border-white/15 bg-black shadow-2xl sm:block">
                <img
                  src={MEDIA_PHOTOS.mk1Update.src}
                  alt={MEDIA_PHOTOS.mk1Update.alt}
                  loading="lazy"
                  style={{ objectPosition: MEDIA_PHOTOS.mk1Update.objectPosition }}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <h2 className="display-section text-titanium text-[clamp(2.25rem,5.2vw,4.6rem)] font-bold">
                  十年进化 · 从水塔到双回收
                </h2>
                <div className="font-mono-tech flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] tracking-[0.14em] text-[#D4D4DC] sm:text-[14px]">
                  <span>2016 ITS</span>
                  <span className="text-white/30">→</span>
                  <span>2019 STARHOPPER</span>
                  <span className="text-white/30">→</span>
                  <span>2021 SN15</span>
                  <span className="text-white/30">→</span>
                  <span className="text-[#7DD3FC]">2026 DOUBLE CATCH</span>
                </div>
              </div>

              <span className="hud-glass inline-flex min-h-[48px] w-fit shrink-0 items-center gap-3 rounded-full px-5 text-[13px] font-medium tracking-[0.08em] text-white transition-all duration-300 group-hover:border-[#7DD3FC]/60 group-hover:text-[#7DD3FC]">
                <span className="font-mono-tech">ENTER TIMELINE</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </Link>
      </RevealSection>

      {/* ================================================================
          BAND 3: INTERACTIVE REAL-MEDIA CINEMA REEL (CINEMA_REEL + LIGHTBOX)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="editorial-kicker text-[#7DD3FC]">
              CINEMA ARCHIVE // SPACEX OFFICIAL MEDIA
            </span>
            <h2 className="display-section text-titanium">实景影像档案</h2>
          </div>

          {/* Category Filter Rail (ALL / LAUNCH / CATCH / RAPTOR / ORBIT) */}
          <div
            role="tablist"
            aria-label="实景影像分类筛选"
            className="flex flex-wrap items-center gap-1.5 rounded-[16px] border border-white/[0.09] bg-[#0A0C12] p-1"
          >
            {REEL_FILTERS.map((tab) => {
              const active = reelFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setReelFilter(tab.id)}
                  className={`relative min-h-[44px] rounded-[12px] px-4 font-mono-tech text-[12px] tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                    active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cinemaReelFilterPill"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 z-0 rounded-[12px] border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={reelFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_APPLE }}
            className={`grid grid-cols-1 gap-4 sm:gap-5 ${
              reelFilter === 'ALL'
                ? 'sm:grid-cols-2 lg:grid-cols-3'
                : filteredReel.length === 4
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredReel.map((item, idx) => {
              const isWideAll =
                reelFilter === 'ALL' && (idx === 0 || idx === 6 || idx === 11);
              return (
                <div
                  key={item.id}
                  className={isWideAll ? 'lg:col-span-2' : ''}
                >
                  <CinemaMediaPlate
                    src={item.posterSrc || item.src}
                    videoSrc={item.videoSrc}
                    title={item.title}
                    subtitle={item.enTitle}
                    tag={item.tag}
                    objectPosition={item.objectPosition}
                    aspectClass={
                      isWideAll
                        ? 'aspect-[16/10] lg:aspect-[21/10]'
                        : 'aspect-[16/10]'
                    }
                    onOpenLightbox={() => openReelLightbox(item)}
                    className="h-full"
                  />
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </RevealSection>

      {/* ================================================================
          BAND 4: COMPACT FLIGHT 17 LIVE COUNTDOWN STRIP
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 pb-6 pt-4 sm:px-6 lg:px-8">
        <LiveCountdownBanner />
      </RevealSection>

      {/* Fullscreen Media Lightbox */}
      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </PageTransition>
  );
};
