import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Crosshair,
  Maximize2,
  Pause,
  Play,
  Video,
} from 'lucide-react';
import {
  MEDIA_PHOTOS,
  MEDIA_VIDEOS,
  MediaPhoto,
} from '../data/mediaManifest';
import {
  BLOCK_GENERATIONS,
  CATCH_PHASES,
  VEHICLE_HOTSPOTS,
} from '../data/starshipData';
import {
  BlurText,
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
} from '../components/MotionPrimitives';

type HardwareCamera = 'pad' | 'ascent';

const HOTSPOT_CLOSEUP_PHOTOS: Record<string, MediaPhoto> = {
  'pez-bay': MEDIA_PHOTOS.starlinkOrbit,
  'tps-tiles': MEDIA_PHOTOS.reentryPlasma,
  'ship-raptors': MEDIA_PHOTOS.raptorFire,
  'hot-stage': MEDIA_PHOTOS.hotStage,
  'grid-fins': MEDIA_PHOTOS.catchTower,
  'booster-cluster': MEDIA_PHOTOS.boosterStaticFire,
};

/**
 * Calibrated reticle coordinates locked to real SpaceX 2600x1200 full-stack photography.
 * Combined with matching horizontal object-position, every reticle stays locked across 375px-1440px.
 */
const HARDWARE_RETICLE_COORDS: Record<
  HardwareCamera,
  Record<string, { xPct: number; yPct: number }>
> = {
  pad: {
    'pez-bay': { xPct: 51.5, yPct: 16.5 },
    'tps-tiles': { xPct: 54.5, yPct: 28.5 },
    'ship-raptors': { xPct: 48.0, yPct: 38.5 },
    'hot-stage': { xPct: 55.2, yPct: 45.5 },
    'grid-fins': { xPct: 47.5, yPct: 54.0 },
    'booster-cluster': { xPct: 51.5, yPct: 86.0 },
  },
  ascent: {
    'pez-bay': { xPct: 51.0, yPct: 15.5 },
    'tps-tiles': { xPct: 54.2, yPct: 26.5 },
    'ship-raptors': { xPct: 47.6, yPct: 35.5 },
    'hot-stage': { xPct: 55.0, yPct: 41.5 },
    'grid-fins': { xPct: 47.2, yPct: 49.0 },
    'booster-cluster': { xPct: 51.0, yPct: 76.5 },
  },
};

const CATCH_PHASE_MEDIA: {
  photo: MediaPhoto;
  useDroneVideo?: boolean;
  labelTag: string;
}[] = [
  {
    photo: MEDIA_PHOTOS.hotStage,
    labelTag: 'ONBOARD // HOT-STAGE SEPARATION',
  },
  {
    photo: MEDIA_PHOTOS.shipCatch,
    labelTag: 'STARBASE // TERMINAL GLIDE',
  },
  {
    photo: MEDIA_PHOTOS.catchTower,
    labelTag: 'TOWER CAM // 13→3 LANDING BURN',
  },
  {
    photo: MEDIA_PHOTOS.boosterCatch,
    useDroneVideo: true,
    labelTag: 'LIVE FOOTAGE // MECHAZILLA CATCH',
  },
];

const HERO_METRICS = [
  { code: '01', label: 'FULL STACK', value: 124.4, decimals: 1, suffix: ' m' },
  { code: '02', label: 'DIAMETER', value: 9.0, decimals: 1, prefix: 'Ø ', suffix: ' m' },
  { code: '03', label: 'PROPELLANT', value: 5250, decimals: 0, suffix: ' t' },
  { code: '04', label: 'LIFTOFF THRUST', value: 8400, decimals: 0, suffix: '+ tf' },
];

export const StarshipPage: React.FC = () => {
  const [hardwareCamera, setHardwareCamera] = useState<HardwareCamera>('pad');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(VEHICLE_HOTSPOTS[0].id);
  const [catchPhaseIdx, setCatchPhaseIdx] = useState<number>(3);
  const [autoCycleCatch, setAutoCycleCatch] = useState<boolean>(false);
  const [selectedBlockId, setSelectedBlockId] = useState<'block1' | 'block2' | 'block3'>('block3');
  const [lightboxItem, setLightboxItem] = useState<MediaLightboxItem | null>(null);

  const activeHotspot =
    VEHICLE_HOTSPOTS.find((h) => h.id === selectedHotspotId) || VEHICLE_HOTSPOTS[0];
  const activeCloseup = HOTSPOT_CLOSEUP_PHOTOS[activeHotspot.id] || MEDIA_PHOTOS.starbasePad;
  const activeStagePhoto =
    hardwareCamera === 'pad' ? MEDIA_PHOTOS.starbasePad : MEDIA_PHOTOS.starshipLaunch;
  const activeCatchPhase = CATCH_PHASES[catchPhaseIdx];
  const activeCatchMedia = CATCH_PHASE_MEDIA[catchPhaseIdx];
  const activeBlock =
    BLOCK_GENERATIONS.find((b) => b.id === selectedBlockId) || BLOCK_GENERATIONS[2];

  useEffect(() => {
    if (!autoCycleCatch) return;
    const timer = window.setInterval(() => {
      setCatchPhaseIdx((prev) => (prev + 1) % CATCH_PHASES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoCycleCatch]);

  const openPhotoLightbox = (photo: MediaPhoto, videoSrc?: string) => {
    setLightboxItem({
      src: photo.src,
      videoSrc,
      title: `${photo.title} · ${photo.enTitle}`,
      tag: photo.tag,
      credit: photo.credit,
    });
  };

  return (
    <PageTransition chapterCode="02" chapterLabel="STARSHIP & CATCH">
      {/* ================================================================
          BAND 1: FULL-BLEED REAL STARBASE FULL-STACK HERO
         ================================================================ */}
      <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#050508]">
        <div className="relative flex flex-1 flex-col justify-end overflow-hidden pt-28 pb-12 sm:pb-16">
          <CinemaVideoStage
            posterSrc={MEDIA_PHOTOS.starbasePad.src}
            alt={MEDIA_PHOTOS.starbasePad.alt}
            className="!absolute inset-0 h-full w-full"
            imgClassName="object-[51.5%_40%]"
            overlayClassName="bg-gradient-to-t from-[#050508] via-[#050508]/28 to-[#050508]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050508]/92 via-[#050508]/45 to-transparent"
          />

          {/* Single Atmospheric Light Source per Hero Viewport */}
          <Spotlight accent="cyan" className="z-[2]" />

          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-[780px] space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_APPLE }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-2 w-2 rounded-full bg-[#7DD3FC] shadow-[0_0_12px_#7DD3FC]" />
                <span className="editorial-kicker text-[#E4E4E7]">
                  02 // SUPER HEAVY + STARSHIP V3 · STARBASE OLP-2
                </span>
              </motion.div>

              <div className="space-y-4">
                <BlurText
                  text="BLOCK 3 · 全箭双回收"
                  className="display-hero text-titanium"
                />
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2, ease: EASE_APPLE }}
                  className="font-mono-tech max-w-[54ch] text-[14px] tracking-[0.06em] text-[#D4D4DC] sm:text-[16px]"
                >
                  72.3 m BOOSTER + 52.1 m SHIP · 304L STAINLESS STEEL · DUAL TOWER CATCH
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE_APPLE }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MovingBorderButton
                  onClick={() => {
                    document
                      .getElementById('hardware-explorer')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Crosshair className="h-4 w-4 text-[#7DD3FC]" />
                  <span>实景舱段透视</span>
                </MovingBorderButton>

                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('catch-cinema')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[16px] border border-white/15 bg-white/[0.04] px-5 text-[14.5px] font-medium text-[#E4E4E7] backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <span>筷子捕获实拍</span>
                  <ArrowDown className="h-4 w-4 text-[#7DD3FC]" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Hard Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38, ease: EASE_APPLE }}
          className="relative z-10 border-y border-white/[0.09] bg-[#050508]/80 backdrop-blur-xl"
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-2 gap-px bg-white/[0.08] lg:grid-cols-4">
            {HERO_METRICS.map((m) => (
              <div
                key={m.code}
                className="bg-[#050508] px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
              >
                <div className="editorial-kicker text-[10px] text-white/45">
                  {m.code} // {m.label}
                </div>
                <div className="font-mono-tech mt-1.5 text-[24px] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[30px] lg:text-[34px]">
                  <CountUpMetric
                    value={m.value}
                    decimals={m.decimals}
                    prefix={m.prefix}
                    suffix={m.suffix}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          BAND 2: REAL PHOTOGRAPHY HARDWARE CALLOUT EXPLORER (ZERO SVG BLUEPRINT)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div id="hardware-explorer" className="scroll-mt-24">
          {/* Minimal Aerospace Header + Real Camera Switcher */}
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="space-y-2.5">
              <span className="editorial-kicker text-[#7DD3FC]">
                01 // REAL HARDWARE RETICLE · 6 SUBSYSTEMS
              </span>
              <h2 className="display-section text-titanium">全箭实景舱段标定</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="tablist"
                aria-label="全箭实拍视角切换"
                className="inline-flex rounded-[14px] border border-white/[0.1] bg-[#0A0C12] p-1"
              >
                {(
                  [
                    { id: 'pad', label: 'PAD STACK · V3' },
                    { id: 'ascent', label: 'ASCENT · 33 RAPTOR' },
                  ] as const
                ).map((cam) => {
                  const active = hardwareCamera === cam.id;
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHardwareCamera(cam.id)}
                      className={`relative min-h-[44px] rounded-[10px] px-4 font-mono-tech text-[11.5px] tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                        active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hardwareCameraPill"
                          transition={SPRING_CONTROL}
                          className="absolute inset-0 z-0 rounded-[10px] border border-white/15 bg-white/[0.11]"
                        />
                      )}
                      <span className="relative z-10">{cam.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => openPhotoLightbox(activeStagePhoto)}
                aria-label="全屏查看当前全箭实拍大图"
                className="hud-glass flex h-[54px] w-[54px] items-center justify-center rounded-[14px] text-white/80 transition-colors hover:border-[#7DD3FC]/55 hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
              >
                <Maximize2 className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Edge-to-Edge Aerospace Crosshair Photo Stage */}
          <div className="cinema-crosshair relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#050508] shadow-[0_32px_90px_-32px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-auto lg:h-[700px] xl:h-[740px]">
              {/* Real SpaceX Full-Stack Photography */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={hardwareCamera}
                  src={activeStagePhoto.src}
                  alt={activeStagePhoto.alt}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.45, ease: EASE_APPLE }}
                  style={{
                    objectPosition: hardwareCamera === 'pad' ? '51.5% 50%' : '51.0% 50%',
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Subtle Vignettes Keeping Rocket Crystal Clear */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050508]/75 via-transparent to-[#050508]/80 lg:from-[#050508]/70 lg:via-transparent lg:to-[#050508]/78"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/65 via-transparent to-[#050508]/35"
              />
              <div aria-hidden="true" className="cinema-grain absolute inset-0" />

              {/* Top-Left Camera Tag */}
              <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2.5 sm:left-6 sm:top-6">
                <span className="hud-glass editorial-kicker rounded-full px-3 py-1 text-[10px] text-[#E4E4E7]">
                  {activeStagePhoto.tag}
                </span>
              </div>

              {/* 6 Pulsing Aerospace Reticle Callouts Locked Directly Over Hardware */}
              {VEHICLE_HOTSPOTS.map((spot) => {
                const active = spot.id === selectedHotspotId;
                const coords = HARDWARE_RETICLE_COORDS[hardwareCamera][spot.id] || {
                  xPct: spot.xPct,
                  yPct: spot.yPct,
                };
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    aria-label={`选择舱段 ${spot.code} ${spot.name}`}
                    aria-pressed={active}
                    style={{ left: `${coords.xPct}%`, top: `${coords.yPct}%` }}
                    className="group absolute z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                  >
                    {/* Pulsing Outer Reticle Ring */}
                    <span
                      className={`pointer-events-none absolute h-9 w-9 rounded-full border transition-all duration-300 ${
                        active
                          ? 'animate-ping border-[#7DD3FC]/80 opacity-65'
                          : 'border-white/25 opacity-0 group-hover:opacity-80'
                      }`}
                    />
                    <span
                      className={`relative flex h-7 w-7 items-center justify-center rounded-full font-mono-tech text-[10px] font-semibold transition-all duration-200 ${
                        active
                          ? 'scale-110 border-2 border-white bg-[#7DD3FC] text-[#050508] shadow-[0_0_26px_rgba(125,211,252,0.95)]'
                          : 'border border-white/55 bg-[#050508]/80 text-white backdrop-blur-md group-hover:scale-105 group-hover:border-[#7DD3FC] group-hover:text-[#7DD3FC]'
                      }`}
                    >
                      {spot.code.split('-')[1]}
                    </span>
                  </button>
                );
              })}

              {/* Desktop Left Compact Quick-Select Index Rail */}
              <div className="absolute left-6 top-1/2 z-30 hidden w-[236px] -translate-y-1/2 flex-col gap-2 lg:flex">
                <span className="editorial-kicker mb-1 px-1 text-[10px] text-white/50">
                  INDEX // S-01 → B-06
                </span>
                {VEHICLE_HOTSPOTS.map((spot) => {
                  const active = spot.id === selectedHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(spot.id)}
                      className={`group flex min-h-[46px] items-center justify-between rounded-[12px] border px-3.5 text-left backdrop-blur-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                        active
                          ? 'border-[#7DD3FC]/60 bg-[#080B14]/88 text-white shadow-[0_0_24px_rgba(125,211,252,0.2)]'
                          : 'border-white/[0.09] bg-[#050508]/62 text-[#B4B4BE] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span
                          className={`font-mono-tech text-[11px] font-semibold ${
                            active ? 'text-[#7DD3FC]' : 'text-white/40 group-hover:text-white/75'
                          }`}
                        >
                          {spot.code}
                        </span>
                        <span className="truncate text-[13px] font-medium">{spot.name}</span>
                      </span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          active ? 'bg-[#7DD3FC]' : 'bg-white/20'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Desktop Right Floating Transparent .hud-glass Telemetry + Closeup Card */}
              <div className="absolute right-6 top-1/2 z-30 hidden w-[348px] -translate-y-1/2 xl:w-[376px] lg:block">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHotspot.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.24, ease: EASE_APPLE }}
                    className="hud-glass overflow-hidden rounded-[20px] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech rounded-full border border-[#7DD3FC]/35 bg-[#7DD3FC]/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#7DD3FC]">
                        {activeHotspot.code}
                      </span>
                      <span className="editorial-kicker text-[10px] text-white/50">
                        {activeHotspot.en}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-white">
                      {activeHotspot.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-snug text-[#C4C4CE]">
                      {activeHotspot.note}
                    </p>

                    {/* Hard Spec Rows */}
                    <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                      {activeHotspot.specs.map((sp) => (
                        <div
                          key={sp.label}
                          className="flex items-center justify-between gap-3 py-2.5 text-[12.5px]"
                        >
                          <span className="text-[#9CA3AF]">{sp.label}</span>
                          <span className="font-mono-tech text-right font-semibold text-white">
                            {sp.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Matching Real SpaceX Closeup Hardware Photo (Click to Lightbox) */}
                    <button
                      type="button"
                      onClick={() => openPhotoLightbox(activeCloseup)}
                      aria-label={`全屏查看 ${activeCloseup.title}`}
                      className="group relative mt-4 block w-full overflow-hidden rounded-[12px] border border-white/12 bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                    >
                      <img
                        src={activeCloseup.src}
                        alt={activeCloseup.alt}
                        style={{ objectPosition: activeCloseup.objectPosition }}
                        className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="font-mono-tech truncate text-[10.5px] tracking-[0.1em] text-white/90">
                          {activeCloseup.tag}
                        </span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#050508]/75 text-white transition-colors group-hover:border-[#7DD3FC]/60 group-hover:text-[#7DD3FC]">
                          <Maximize2 className="h-3 w-3" />
                        </span>
                      </div>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Quick-Select Index Rail + Telemetry Card (< lg) */}
          <div className="mt-4 space-y-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {VEHICLE_HOTSPOTS.map((spot) => {
                const active = spot.id === selectedHotspotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    className={`flex min-h-[46px] items-center gap-2 rounded-[12px] border px-3 text-left transition-colors ${
                      active
                        ? 'border-[#7DD3FC]/55 bg-[#7DD3FC]/12 text-white'
                        : 'border-white/[0.08] bg-[#0B0D14] text-[#A1A1AA]'
                    }`}
                  >
                    <span className="font-mono-tech text-[11px] font-semibold text-[#7DD3FC]">
                      {spot.code}
                    </span>
                    <span className="truncate text-[13px] font-medium">{spot.name}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_APPLE }}
                className="hud-glass grid grid-cols-1 gap-4 rounded-[20px] p-5 sm:grid-cols-12"
              >
                <div className="space-y-3 sm:col-span-7">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tech rounded-full border border-[#7DD3FC]/35 bg-[#7DD3FC]/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#7DD3FC]">
                      {activeHotspot.code}
                    </span>
                    <span className="editorial-kicker text-[10px] text-white/50">
                      {activeHotspot.en}
                    </span>
                  </div>
                  <h3 className="text-[20px] font-semibold text-white">
                    {activeHotspot.name}
                  </h3>
                  <p className="text-[13.5px] text-[#C4C4CE]">{activeHotspot.note}</p>
                  <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {activeHotspot.specs.map((sp) => (
                      <div
                        key={sp.label}
                        className="flex items-center justify-between py-2 text-[13px]"
                      >
                        <span className="text-[#9CA3AF]">{sp.label}</span>
                        <span className="font-mono-tech font-semibold text-white">
                          {sp.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openPhotoLightbox(activeCloseup)}
                  className="group relative overflow-hidden rounded-[12px] border border-white/12 bg-black sm:col-span-5"
                >
                  <img
                    src={activeCloseup.src}
                    alt={activeCloseup.alt}
                    style={{ objectPosition: activeCloseup.objectPosition }}
                    className="aspect-[16/10] h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] text-white/90">
                      {activeCloseup.tag}
                    </span>
                    <Maximize2 className="h-3.5 w-3.5 text-[#7DD3FC]" />
                  </div>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </RevealSection>

      {/* ================================================================
          BAND 3: REAL MECHAZILLA CATCH CINEMA SEQUENCE (ZERO SVG CHOPSTICKS)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div id="catch-cinema" className="scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2.5">
              <span className="editorial-kicker text-[#C084FC]">
                02 // MECHAZILLA RECOVERY · REAL FLIGHT SEQUENCE
              </span>
              <h2 className="display-section text-titanium">筷子塔架捕获全流程</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoCycleCatch((v) => !v)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-white/12 bg-white/[0.04] px-4 font-mono-tech text-[12px] tracking-[0.1em] text-white transition-colors hover:border-[#7DD3FC]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
              >
                {autoCycleCatch ? (
                  <Pause className="h-3.5 w-3.5 text-[#7DD3FC]" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-[#7DD3FC]" />
                )}
                <span>{autoCycleCatch ? 'PAUSE CYCLE' : 'AUTO SEQUENCE'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  openPhotoLightbox(
                    MEDIA_PHOTOS.boosterCatch,
                    MEDIA_VIDEOS.starshipFlight?.src
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[#C084FC]/35 bg-[#C084FC]/10 px-4 font-mono-tech text-[12px] tracking-[0.1em] text-[#E9D5FF] transition-colors hover:border-[#C084FC]/65 hover:bg-[#C084FC]/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                <Video className="h-3.5 w-3.5 text-[#C084FC]" />
                <span>DRONE CATCH 4K</span>
              </button>
            </div>
          </div>

          {/* Full-Bleed 16:9 Cinema Stage */}
          <div className="cinema-crosshair relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#050508] shadow-[0_32px_96px_-32px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[16/10] w-full md:aspect-[16/9]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCatchPhase.id}
                  initial={{ opacity: 0.2, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.45, ease: EASE_APPLE }}
                  className="absolute inset-0"
                >
                  {activeCatchMedia.useDroneVideo ? (
                    <CinemaVideoStage
                      videoSrc={MEDIA_VIDEOS.starshipFlight?.src}
                      posterSrc={activeCatchMedia.photo.src}
                      alt={activeCatchMedia.photo.alt}
                      className="h-full w-full"
                      overlayClassName="bg-gradient-to-t from-[#050508]/92 via-[#050508]/15 to-[#050508]/45"
                    />
                  ) : (
                    <>
                      <img
                        src={activeCatchMedia.photo.src}
                        alt={activeCatchMedia.photo.alt}
                        style={{ objectPosition: activeCatchMedia.photo.objectPosition }}
                        className="ken-burns-slow h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/92 via-[#050508]/20 to-[#050508]/45"
                      />
                      <div aria-hidden="true" className="cinema-grain absolute inset-0" />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Top Stage HUD Bar */}
              <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
                <div className="hud-glass flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      activeCatchMedia.useDroneVideo
                        ? 'animate-pulse bg-[#7DD3FC]'
                        : 'bg-[#C084FC]'
                    }`}
                  />
                  <span className="editorial-kicker text-[10px] text-white/90">
                    {activeCatchMedia.labelTag}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openPhotoLightbox(
                      activeCatchMedia.photo,
                      activeCatchMedia.useDroneVideo
                        ? MEDIA_VIDEOS.starshipFlight?.src
                        : undefined
                    )
                  }
                  aria-label="全屏查看当前捕获阶段实拍"
                  className="hud-glass flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-colors hover:border-[#7DD3FC]/55 hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Responsive Animated Telemetry HUD Overlay (Docked below on mobile, floating over bottom on md+) */}
            <div className="relative z-20 border-t border-white/[0.08] bg-[#07090F] p-4 md:pointer-events-none md:absolute md:inset-x-6 md:bottom-6 md:border-t-0 md:bg-transparent md:p-0">
              <div className="md:pointer-events-auto md:rounded-[18px] md:border md:border-white/[0.11] md:bg-[#080A12]/74 md:px-6 md:py-5 md:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_64px_-24px_rgba(0,0,0,0.8)] md:backdrop-blur-xl">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.16em]">
                      <span className="text-[#7DD3FC]">{activeCatchPhase.time}</span>
                      <span className="text-white/25">//</span>
                      <span className="text-[#C084FC]">{activeCatchPhase.en}</span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-white sm:text-[22px]">
                        {activeCatchPhase.title}
                      </h3>
                      <p className="text-[13px] text-[#C4C4CE] sm:text-[14px]">
                        {activeCatchPhase.callout}
                      </p>
                    </div>
                  </div>

                  {/* Live Numeric HUD Counters */}
                  <div className="grid shrink-0 grid-cols-3 divide-x divide-white/[0.1] border-t border-white/[0.08] pt-3 lg:border-t-0 lg:pt-0">
                    <div className="pr-3 sm:px-5">
                      <div className="editorial-kicker text-[9.5px] text-white/45">
                        ALTITUDE
                      </div>
                      <div className="font-mono-tech mt-1 text-[16px] font-semibold text-white sm:text-[22px]">
                        {activeCatchPhase.altitudeKm}{' '}
                        <span className="text-[11px] font-normal text-white/55">km</span>
                      </div>
                    </div>
                    <div className="px-3 sm:px-5">
                      <div className="editorial-kicker text-[9.5px] text-white/45">
                        VELOCITY
                      </div>
                      <div className="font-mono-tech mt-1 text-[16px] font-semibold text-[#7DD3FC] sm:text-[22px]">
                        {activeCatchPhase.speedKmh.toLocaleString('en-US')}{' '}
                        <span className="text-[11px] font-normal text-white/55">km/h</span>
                      </div>
                    </div>
                    <div className="pl-3 sm:pl-5">
                      <div className="editorial-kicker text-[9.5px] text-white/45">
                        ENGINES
                      </div>
                      <div className="font-mono-tech mt-1 text-[16px] font-semibold text-[#C084FC] sm:text-[22px]">
                        {activeCatchPhase.activeEngines}
                        <span className="text-[12px] font-normal text-white/45"> / 33</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Bold Phase Tabs */}
          <div
            role="tablist"
            aria-label="筷子捕获阶段选择"
            className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {CATCH_PHASES.map((phase, idx) => {
              const active = idx === catchPhaseIdx;
              const shortEn =
                idx === 0
                  ? 'BOOSTBACK'
                  : idx === 1
                    ? 'GLIDE'
                    : idx === 2
                      ? '13→3 BURN'
                      : 'CATCH LOCKED';
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCatchPhaseIdx(idx);
                    setAutoCycleCatch(false);
                  }}
                  className={`relative flex min-h-[76px] flex-col justify-between overflow-hidden rounded-[16px] border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                    active
                      ? 'border-[#7DD3FC]/55 text-white'
                      : 'border-white/[0.08] bg-[#0A0C12] text-[#A1A1AA] hover:border-white/20 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catchPhaseActiveBg"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 z-0 bg-gradient-to-br from-[#7DD3FC]/[0.14] via-[#0F1320] to-[#0A0C12]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2 font-mono-tech text-[11px] tracking-[0.12em]">
                    <span className={active ? 'text-[#7DD3FC]' : 'text-white/45'}>
                      {phase.time}
                    </span>
                    <span className="text-[10px] text-white/45">{shortEn}</span>
                  </div>
                  <div className="relative z-10 mt-2 text-[14.5px] font-semibold leading-tight">
                    {phase.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* ================================================================
          BAND 4: BLOCK 1 -> BLOCK 2 -> BLOCK 3 (V3) RAZOR SPEC MATRIX
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <span className="editorial-kicker text-[#7DD3FC]">
              03 // ARCHITECTURE EVOLUTION · BLK 01 → BLK 03
            </span>
            <h2 className="display-section text-titanium">三代构型硬核参数矩阵</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/history"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[14px] border border-white/12 bg-white/[0.03] px-4 text-[13px] font-medium text-[#D4D4DC] transition-colors hover:border-[#7DD3FC]/50 hover:bg-[#7DD3FC]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
            >
              <span>查看 2016–2026 完整演进历程</span>
              <ArrowRight className="h-4 w-4 text-[#7DD3FC] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            {/* LayoutId Block Switcher */}
            <div
              role="tablist"
              aria-label="星舰构型代际切换"
              className="inline-flex rounded-[14px] border border-white/[0.1] bg-[#0A0C12] p-1"
            >
              {BLOCK_GENERATIONS.map((b) => {
                const active = b.id === selectedBlockId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedBlockId(b.id)}
                    className={`relative min-h-[44px] rounded-[10px] px-4 font-mono-tech text-[12px] tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                      active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blockMatrixPill"
                        transition={SPRING_CONTROL}
                        className="absolute inset-0 z-0 rounded-[10px] border border-white/15 bg-white/[0.11]"
                      />
                    )}
                    <span className="relative z-10">{b.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Razor-Minimal Active Generation Display */}
        <div className="overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#080A10]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBlock.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_APPLE }}
            >
              {/* Top Generation Banner */}
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] px-6 py-7 sm:flex-row sm:items-end sm:px-8">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11.5px] tracking-[0.16em]">
                    <span className="text-[#7DD3FC]">{activeBlock.tag}</span>
                    <span className="text-white/25">·</span>
                    <span className="text-white/50">{activeBlock.era}</span>
                  </div>
                  <h3 className="text-[26px] font-semibold tracking-[-0.03em] text-white sm:text-[34px]">
                    {activeBlock.name}
                  </h3>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="editorial-kicker text-[10px] text-white/45">
                    TOTAL HEIGHT
                  </span>
                  <span className="display-metric text-titanium-accent font-mono-tech">
                    {activeBlock.totalHeight}
                  </span>
                </div>
              </div>

              {/* 6-Column Razor Hairline Telemetry Matrix */}
              <div className="grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { en: 'BOOSTER', label: '超重助推器', val: activeBlock.boosterHeight },
                  { en: 'SHIP', label: '星舰上面级', val: activeBlock.shipHeight },
                  { en: 'PROPELLANT', label: '推进剂装填', val: activeBlock.propellant },
                  { en: 'THRUST', label: '起飞总推力', val: activeBlock.liftoffThrust },
                  { en: 'LEO REUSE', label: '复用运力', val: activeBlock.payloadReusable },
                  { en: 'PROPULSION', label: '发动机配置', val: activeBlock.engineGen },
                ].map((cell) => (
                  <div key={cell.en} className="bg-[#080A10] px-5 py-6 sm:px-6">
                    <div className="editorial-kicker text-[9.5px] text-white/40">
                      {cell.en}
                    </div>
                    <div className="font-mono-tech mt-2.5 text-[18px] font-semibold tracking-[-0.02em] text-white sm:text-[20px]">
                      {cell.val}
                    </div>
                    <div className="mt-1.5 text-[12px] text-[#8A8A98]">{cell.label}</div>
                  </div>
                ))}
              </div>

              {/* Single-Line Milestone Footer */}
              <div className="flex flex-col justify-between gap-2 border-t border-white/[0.08] bg-white/[0.02] px-6 py-4 sm:flex-row sm:items-center sm:px-8">
                <span className="text-[14px] text-[#D4D4DC]">{activeBlock.milestone}</span>
                <span className="font-mono-tech shrink-0 text-[11.5px] tracking-[0.12em] text-[#C084FC]">
                  {activeBlock.gridFins}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All-3 Generations Quick Delta Comparison Strip */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {BLOCK_GENERATIONS.map((gen) => {
            const isCurrent = gen.id === selectedBlockId;
            return (
              <button
                key={gen.id}
                type="button"
                onClick={() => setSelectedBlockId(gen.id)}
                className={`flex min-h-[76px] items-center justify-between rounded-[16px] border px-5 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                  isCurrent
                    ? 'border-[#7DD3FC]/45 bg-[#7DD3FC]/[0.07]'
                    : 'border-white/[0.07] bg-[#080A10] hover:border-white/18'
                }`}
              >
                <div>
                  <div className="font-mono-tech text-[11px] tracking-[0.14em] text-white/50">
                    {gen.code} · {gen.era}
                  </div>
                  <div className="mt-1 text-[15px] font-semibold text-white">
                    {gen.totalHeight} · {gen.liftoffThrust}
                  </div>
                </div>
                <span
                  className={`font-mono-tech text-[12px] font-semibold ${
                    isCurrent ? 'text-[#7DD3FC]' : 'text-white/50'
                  }`}
                >
                  {gen.payloadReusable}
                </span>
              </button>
            );
          })}
        </div>
      </RevealSection>

      {/* Fullscreen Media Lightbox */}
      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </PageTransition>
  );
};
