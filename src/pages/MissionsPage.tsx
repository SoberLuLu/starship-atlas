import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  History,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Thermometer,
} from 'lucide-react';
import { MEDIA_PHOTOS, MEDIA_VIDEOS, MediaPhoto } from '../data/mediaManifest';
import {
  FLIGHT16_TELEMETRY,
  FLIGHT_CHRONICLE,
  FlightRecord,
} from '../data/starshipData';
import { LiveCountdownBanner } from '../components/LiveCountdownBanner';
import {
  BlurText,
  BorderGlowCard,
  CinemaMediaPlate,
  EASE_APPLE,
  MediaLightbox,
  MediaLightboxItem,
  PageTransition,
  RevealSection,
  SPRING_CONTROL,
  Spotlight,
} from '../components/MotionPrimitives';

type FilterKind = 'all' | 'milestones' | 'Block 1' | 'Block 2' | 'Block 3';

/** Map each IFT-01..IFT-16 mission dossier to its most authentic real SpaceX archive photograph */
function getFlightPhoto(flightId: number): MediaPhoto {
  switch (flightId) {
    case 1:
      return MEDIA_PHOTOS.starbasePad;
    case 2:
      return MEDIA_PHOTOS.raptorFire;
    case 3:
      return MEDIA_PHOTOS.orbitalArc;
    case 4:
      return MEDIA_PHOTOS.reentryPlasma;
    case 5:
      return MEDIA_PHOTOS.boosterCatch;
    case 6:
      return MEDIA_PHOTOS.starshipLaunch;
    case 7:
      return MEDIA_PHOTOS.catchTower;
    case 8:
      return MEDIA_PHOTOS.hotStage;
    case 9:
      return MEDIA_PHOTOS.boosterStaticFire;
    case 10:
      return MEDIA_PHOTOS.starlinkOrbit;
    case 11:
      return MEDIA_PHOTOS.reentryPlasma;
    case 12:
      return MEDIA_PHOTOS.reentryPlasma;
    case 13:
      return MEDIA_PHOTOS.orbitalArc;
    case 14:
      return MEDIA_PHOTOS.starbasePad;
    case 15:
      return MEDIA_PHOTOS.shipCatch;
    case 16:
    default:
      return MEDIA_PHOTOS.starshipLaunch;
  }
}

export const MissionsPage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(4); // Dramatic B23 Catch frame on load
  const [isPlaying, setIsPlaying] = useState(false);
  const [filter, setFilter] = useState<FilterKind>('all');
  const [selectedFlightId, setSelectedFlightId] = useState<number>(16);
  const [lightboxItem, setLightboxItem] = useState<MediaLightboxItem | null>(null);

  const frame = FLIGHT16_TELEMETRY[frameIdx];

  // Resolve real SpaceX photograph dynamically per telemetry frame (Flight 15 real ship catch for S43 CATCH!)
  const activeStagePhoto: MediaPhoto =
    frame.id === 9 ? MEDIA_PHOTOS.shipCatch : MEDIA_PHOTOS[frame.photoSlot];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % FLIGHT16_TELEMETRY.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const filteredFlights = useMemo(() => {
    if (filter === 'all') return FLIGHT_CHRONICLE;
    if (filter === 'milestones') return FLIGHT_CHRONICLE.filter((f) => Boolean(f.milestone));
    return FLIGHT_CHRONICLE.filter((f) => f.block === filter);
  }, [filter]);

  const handleFilterChange = (nextFilter: FilterKind) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? FLIGHT_CHRONICLE
        : nextFilter === 'milestones'
          ? FLIGHT_CHRONICLE.filter((f) => Boolean(f.milestone))
          : FLIGHT_CHRONICLE.filter((f) => f.block === nextFilter);
    if (nextList.length > 0 && !nextList.some((f) => f.id === selectedFlightId)) {
      setSelectedFlightId(nextList[nextList.length - 1].id);
    }
  };

  const activeFlight: FlightRecord =
    FLIGHT_CHRONICLE.find((f) => f.id === selectedFlightId) ||
    FLIGHT_CHRONICLE[FLIGHT_CHRONICLE.length - 1];
  const activeFlightPhoto = getFlightPhoto(activeFlight.id);

  // Dual-line SVG sparkline coordinates (explicit numeric coordinates for zero Motion errors)
  const shipVelPath = FLIGHT16_TELEMETRY.map((pt, i) => {
    const x = 36 + (i / (FLIGHT16_TELEMETRY.length - 1)) * 488;
    const y = 132 - (pt.shipSpeedKmh / 29000) * 108;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const shipAltPath = FLIGHT16_TELEMETRY.map((pt, i) => {
    const x = 36 + (i / (FLIGHT16_TELEMETRY.length - 1)) * 488;
    const y = 132 - (pt.shipAltKm / 290) * 108;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const curX = Number((36 + (frameIdx / (FLIGHT16_TELEMETRY.length - 1)) * 488).toFixed(2));
  const curVelY = Number((132 - (frame.shipSpeedKmh / 29000) * 108).toFixed(2));
  const curAltY = Number((132 - (frame.shipAltKm / 290) * 108).toFixed(2));

  // SpaceX Curved Broadcast Arc math: M 24 46 Q 500 6 976 46 (viewBox 1000 x 58)
  const progressRatio = frameIdx / (FLIGHT16_TELEMETRY.length - 1);
  const arcLeftPct = 2.4 + 95.2 * progressRatio;
  const arcTopPct = ((46 - 80 * progressRatio * (1 - progressRatio)) / 58) * 100;

  const statusTone = (result: 'catch' | 'splash' | 'lost') => {
    if (result === 'catch') return 'border-[#7DD3FC]/40 bg-[#7DD3FC]/15 text-[#7DD3FC]';
    if (result === 'splash') return 'border-white/20 bg-white/[0.06] text-[#E4E4E7]';
    return 'border-white/10 bg-white/[0.03] text-[#8A8A98]';
  };

  return (
    <PageTransition chapterCode="05" chapterLabel="FLIGHTS & HUD">
      {/* ================================================================
          BAND 1: SLEEK COMPACT HEADER + FLIGHT 17 COUNTDOWN
         ================================================================ */}
      <section className="relative overflow-hidden pb-6 pt-24 sm:pb-8 sm:pt-28">
        <Spotlight accent="indigo" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="editorial-kicker text-[#7DD3FC]">
                  CHAPTER 05 // MISSION TELEMETRY &amp; ARCHIVE
                </span>
                <span className="h-[1px] w-6 bg-white/20" />
                <span className="editorial-kicker text-white/50">IFT-01 → IFT-17</span>
              </div>
              <BlurText text="16 飞直播遥测 · 全试飞档案" className="display-section text-titanium" />
            </div>

            <div className="font-mono-tech flex items-center gap-2.5 text-[12px] tracking-[0.12em] text-white/55">
              <span className="h-2 w-2 rounded-full bg-[#7DD3FC] shadow-[0_0_10px_#7DD3FC]" />
              <span>IFT-16 · B23 + S43 DOUBLE CATCH</span>
            </div>
          </div>

          <div id="countdown" className="mt-6 scroll-mt-24">
            <LiveCountdownBanner compact />
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 2: HERO-GRADE FULL-BLEED FLIGHT 16 BROADCAST TELEMETRY STAGE
         ================================================================ */}
      <section className="mx-auto max-w-[1360px] px-3 pb-16 sm:px-6 lg:pb-24">
        <div className="cinema-crosshair relative overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#050508] shadow-[0_32px_96px_-24px_rgba(0,0,0,0.95)]">
          {/* Dynamic Full-Bleed Crossfading SpaceX Photography Backdrop */}
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050508]">
            <AnimatePresence mode="sync">
              <motion.img
                key={activeStagePhoto.id}
                src={activeStagePhoto.src}
                alt={activeStagePhoto.alt}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: EASE_APPLE }}
                style={{ objectPosition: activeStagePhoto.objectPosition }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            {/* Broadcast Scrim Vignette for Razor HUD Legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/80 via-[#050508]/25 to-[#050508]/95" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/65 via-transparent to-[#050508]/55" />
            <div className="cinema-grain absolute inset-0" />
          </div>

          {/* Foreground Broadcast HUD Stack */}
          <div className="relative z-10 flex min-h-[650px] flex-col justify-between p-4 sm:p-6 lg:min-h-[730px] lg:p-8">
            {/* TOP BROADCAST BAR */}
            <div className="hud-glass flex flex-wrap items-center justify-between gap-4 rounded-[18px] px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex min-w-0 flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/40 bg-[#7DD3FC]/15 px-3 py-1 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#7DD3FC]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC] shadow-[0_0_8px_#7DD3FC]" />
                  FLIGHT 16 · B23 + S43
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono-tech text-[10.5px] tracking-[0.14em] text-white/90">
                  {frame.phaseBadge}
                </span>
                <span className="truncate text-[16px] font-semibold tracking-[-0.015em] text-white sm:text-[18px]">
                  {frame.label}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="font-mono-tech mr-1 text-[24px] font-bold leading-none tracking-[0.03em] text-white sm:text-[32px]">
                  {frame.tPlus}
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((v) => !v)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[#7DD3FC]/45 bg-[#7DD3FC]/18 px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#7DD3FC]/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 text-[#7DD3FC]" />
                  ) : (
                    <Play className="h-4 w-4 text-[#7DD3FC]" />
                  )}
                  <span>{isPlaying ? '暂停' : '回放'}</span>
                </button>

                <button
                  type="button"
                  aria-label="从升空重新播放"
                  onClick={() => {
                    setFrameIdx(0);
                    setIsPlaying(true);
                  }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/15 bg-white/[0.06] text-white/85 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  aria-label={`全屏查看当前实拍帧：${activeStagePhoto.title}`}
                  onClick={() =>
                    setLightboxItem({
                      src: activeStagePhoto.src,
                      title: `${frame.tPlus} · ${activeStagePhoto.title}`,
                      tag: activeStagePhoto.tag,
                      credit: `${activeStagePhoto.credit} · ${activeStagePhoto.enTitle}`,
                    })
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/15 bg-white/[0.06] text-white/85 transition-colors hover:border-[#7DD3FC]/50 hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* MIDDLE OPEN CINEMA WINDOW: Live Camera Feed Stamp */}
            <div className="my-6 flex flex-1 items-end justify-between gap-4 sm:my-10">
              <div className="hud-glass inline-flex flex-wrap items-center gap-2.5 rounded-full px-3.5 py-1.5">
                <span className="editorial-kicker text-[10px] text-[#7DD3FC]">
                  CAM // {activeStagePhoto.tag}
                </span>
                <span className="text-white/25">|</span>
                <span className="text-[12.5px] font-medium text-white/90">
                  {activeStagePhoto.title}
                </span>
              </div>

              <div className="hud-glass hidden rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] tracking-[0.1em] text-white/75 md:block">
                FLAP {frame.flapAngleDeg}° · TPS {frame.tpsTempC}°C
              </div>
            </div>

            {/* LOWER TRANSLUCENT HUD INSTRUMENTS + CURVED BROADCAST SCRUBBER */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Left 5 Cols: Dual-Line Speed/Altitude SVG Sparkline + Director Callout */}
                <div className="hud-glass flex flex-col justify-between rounded-[18px] p-4 sm:p-5 lg:col-span-5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10.5px]">
                    <span className="tracking-[0.14em] text-white/55">S43 PROFILE</span>
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[#7DD3FC]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" /> VEL (km/h)
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#C084FC]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C084FC]" /> ALT (km)
                      </span>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 560 148"
                    className="w-full"
                    aria-label="Flight 16 速度与高度遥测曲线"
                  >
                    {[24, 60, 96, 132].map((y) => (
                      <line
                        key={y}
                        x1={36}
                        y1={y}
                        x2={524}
                        y2={y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeDasharray="3 4"
                      />
                    ))}
                    <polyline
                      fill="none"
                      stroke="#7DD3FC"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={shipVelPath}
                    />
                    <polyline
                      fill="none"
                      stroke="#C084FC"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={shipAltPath}
                    />
                    <motion.line
                      x1={curX}
                      x2={curX}
                      y1={16}
                      y2={136}
                      initial={false}
                      animate={{ x1: curX, x2: curX }}
                      transition={SPRING_CONTROL}
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                    />
                    <motion.circle
                      cx={curX}
                      cy={curVelY}
                      r={5}
                      initial={false}
                      animate={{ cx: curX, cy: curVelY }}
                      transition={SPRING_CONTROL}
                      fill="#7DD3FC"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                    <motion.circle
                      cx={curX}
                      cy={curAltY}
                      r={5}
                      initial={false}
                      animate={{ cx: curX, cy: curAltY }}
                      transition={SPRING_CONTROL}
                      fill="#C084FC"
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                    <text
                      x={30}
                      y={28}
                      fill="#7DD3FC"
                      fontSize={9.5}
                      textAnchor="end"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      28k
                    </text>
                    <text
                      x={30}
                      y={135}
                      fill="rgba(255,255,255,0.45)"
                      fontSize={9.5}
                      textAnchor="end"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      0
                    </text>
                    <text
                      x={530}
                      y={28}
                      fill="#C084FC"
                      fontSize={9.5}
                      textAnchor="start"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      280
                    </text>
                  </svg>

                  <div className="mt-2.5 flex items-baseline gap-2 border-t border-white/[0.08] pt-2.5 text-[13px] text-white/90">
                    <span className="font-mono-tech shrink-0 text-[10.5px] font-semibold tracking-[0.14em] text-[#7DD3FC]">
                      CALLOUT //
                    </span>
                    <span className="truncate">{frame.callout}</span>
                  </div>
                </div>

                {/* Right 7 Cols: Translucent Vehicle Telemetry Gauges */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
                  {/* Ship S43 Velocity & Altitude + Propellant */}
                  <div className="hud-glass col-span-2 flex flex-col justify-between rounded-[18px] p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="editorial-kicker text-[9.5px] text-[#7DD3FC]">
                          STARSHIP S43
                        </div>
                        <div className="mt-1.5 font-mono-tech text-[28px] font-bold leading-none text-white sm:text-[32px]">
                          {frame.shipSpeedKmh.toLocaleString()}
                          <span className="ml-1.5 text-[12px] font-normal text-white/55">
                            km/h
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="editorial-kicker text-[9.5px] text-white/45">ALTITUDE</div>
                        <div className="mt-1.5 font-mono-tech text-[20px] font-semibold leading-none text-[#C084FC]">
                          {frame.shipAltKm}
                          <span className="ml-1 text-[11px] font-normal text-white/55">km</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-3">
                      <div className="flex items-center justify-between font-mono-tech text-[10.5px] text-white/70">
                        <span>S43 LOX {frame.shipLoxPct}%</span>
                        <span>CH4 {frame.shipCh4Pct}%</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="h-2 overflow-hidden rounded-full bg-white/[0.1]">
                          <motion.div
                            initial={false}
                            animate={{ scaleX: frame.shipLoxPct / 100 }}
                            transition={{ duration: 0.32, ease: EASE_APPLE }}
                            className="h-full w-full origin-left rounded-full bg-[#7DD3FC]"
                          />
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/[0.1]">
                          <motion.div
                            initial={false}
                            animate={{ scaleX: frame.shipCh4Pct / 100 }}
                            transition={{ duration: 0.32, ease: EASE_APPLE }}
                            className="h-full w-full origin-left rounded-full bg-[#C084FC]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booster B23 Velocity & Altitude + Propellant */}
                  <div className="hud-glass col-span-2 flex flex-col justify-between rounded-[18px] p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="editorial-kicker text-[9.5px] text-white/60">
                          BOOSTER B23
                        </div>
                        <div className="mt-1.5 font-mono-tech text-[28px] font-bold leading-none text-white sm:text-[32px]">
                          {frame.boosterSpeedKmh.toLocaleString()}
                          <span className="ml-1.5 text-[12px] font-normal text-white/55">
                            km/h
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="editorial-kicker text-[9.5px] text-white/45">ALTITUDE</div>
                        <div className="mt-1.5 font-mono-tech text-[20px] font-semibold leading-none text-white/90">
                          {frame.boosterAltKm}
                          <span className="ml-1 text-[11px] font-normal text-white/55">km</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-3">
                      <div className="flex items-center justify-between font-mono-tech text-[10.5px] text-white/70">
                        <span>B23 LOX {frame.boosterLoxPct}%</span>
                        <span>CH4 {frame.boosterCh4Pct}%</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="h-2 overflow-hidden rounded-full bg-white/[0.1]">
                          <motion.div
                            initial={false}
                            animate={{ scaleX: frame.boosterLoxPct / 100 }}
                            transition={{ duration: 0.32, ease: EASE_APPLE }}
                            className="h-full w-full origin-left rounded-full bg-white/85"
                          />
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/[0.1]">
                          <motion.div
                            initial={false}
                            animate={{ scaleX: frame.boosterCh4Pct / 100 }}
                            transition={{ duration: 0.32, ease: EASE_APPLE }}
                            className="h-full w-full origin-left rounded-full bg-[#7DD3FC]/80"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Active Engines */}
                  <div className="hud-glass col-span-1 flex flex-col justify-between rounded-[18px] p-4 sm:col-span-2">
                    <div className="flex items-center gap-1.5 editorial-kicker text-[9.5px] text-white/55">
                      <Flame className="h-3.5 w-3.5 text-[#7DD3FC]" />
                      ACTIVE ENGINES
                    </div>
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <span className="font-mono-tech text-[22px] font-bold text-white">
                        B:{frame.boosterEngines} · S:{frame.shipEngines}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#7DD3FC]">RAPTOR 3</span>
                    </div>
                  </div>

                  {/* TPS Thermal & Flap Angle */}
                  <div className="hud-glass col-span-1 flex flex-col justify-between rounded-[18px] p-4 sm:col-span-2">
                    <div className="flex items-center gap-1.5 editorial-kicker text-[9.5px] text-white/55">
                      <Thermometer className="h-3.5 w-3.5 text-[#C084FC]" />
                      TPS THERMAL
                    </div>
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <span
                        className={`font-mono-tech text-[22px] font-bold ${
                          frame.tpsTempC >= 1000 ? 'text-[#C084FC]' : 'text-white'
                        }`}
                      >
                        {frame.tpsTempC}°C
                      </span>
                      <span className="font-mono-tech text-[11px] text-white/60">
                        FLAP {frame.flapAngleDeg}°
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AUTHENTIC SPACEX CURVED BROADCAST ARC SCRUBBER */}
              <div className="hud-glass rounded-[18px] px-4 py-4 sm:px-6 sm:py-5">
                <div className="relative">
                  <div className="relative h-12 w-full sm:h-14">
                    <svg
                      viewBox="0 0 1000 58"
                      className="h-full w-full"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      {/* Dim Right Arc */}
                      <path
                        d="M 24 46 Q 500 6 976 46"
                        fill="none"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth={2.5}
                        vectorEffect="non-scaling-stroke"
                      />
                      {/* Bright Completed Left Arc */}
                      <motion.path
                        d="M 24 46 Q 500 6 976 46"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={3}
                        vectorEffect="non-scaling-stroke"
                        initial={false}
                        animate={{ pathLength: Math.max(0.02, progressRatio) }}
                        transition={{ duration: 0.32, ease: EASE_APPLE }}
                      />
                    </svg>
                    {/* Aspect-Ratio-Proof Circular Glowing Arc Marker */}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ left: `${arcLeftPct}%`, top: `${arcTopPct}%` }}
                      transition={SPRING_CONTROL}
                      className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#7DD3FC] shadow-[0_0_16px_rgba(125,211,252,0.9)]"
                    />
                  </div>

                  <div className="-mt-1 px-2">
                    <input
                      type="range"
                      min={0}
                      max={FLIGHT16_TELEMETRY.length - 1}
                      step={1}
                      value={frameIdx}
                      aria-label="拖动 Flight 16 直播遥测弧形进度条"
                      onChange={(e) => {
                        setIsPlaying(false);
                        setFrameIdx(Number(e.target.value));
                      }}
                      className="telemetry-slider w-full"
                    />
                  </div>
                </div>

                {/* Clickable Milestone Pills (LIFTOFF .. S43 CATCH) */}
                <div className="mt-3.5 flex flex-wrap gap-1.5 sm:gap-2">
                  {FLIGHT16_TELEMETRY.map((item, idx) => {
                    const done = idx <= frameIdx;
                    const current = idx === frameIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setFrameIdx(idx);
                        }}
                        className={`min-h-[40px] rounded-[10px] border px-2.5 font-mono-tech text-[11px] tracking-[0.04em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] sm:px-3 ${
                          current
                            ? 'border-white bg-white font-bold text-[#050508] shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                            : done
                              ? 'border-white/25 bg-white/[0.1] text-white'
                              : 'border-white/[0.08] bg-white/[0.03] text-white/55 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 3: IFT-01 -> IFT-16 BOLD INTERACTIVE ARCHIVE GRID + DOSSIER
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 editorial-kicker text-[#C084FC]">
              <History className="h-3.5 w-3.5" />
              FLIGHT CHRONICLE // 2023 – 2026
            </span>
            <h2 className="display-section text-titanium">IFT-01 → IFT-16 完整档案</h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <Link
              to="/history"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[14px] border border-white/12 bg-white/[0.04] px-4 text-[13px] font-medium text-[#E4E4E7] transition-colors hover:border-[#7DD3FC]/50 hover:bg-[#7DD3FC]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
            >
              <span>回溯 Starhopper &amp; SN8–SN15 前传历程</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#7DD3FC] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            {/* Filter Pill Bar */}
            <div
              role="tablist"
              aria-label="筛选试飞档案"
              className="flex flex-wrap gap-1 rounded-[16px] border border-white/10 bg-[#0D0F15] p-1"
            >
              {(
                [
                  { id: 'all', label: '全部 16 飞' },
                  { id: 'milestones', label: '关键里程碑' },
                  { id: 'Block 1', label: 'Block 1' },
                  { id: 'Block 2', label: 'Block 2' },
                  { id: 'Block 3', label: 'Block 3' },
                ] as { id: FilterKind; label: string }[]
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`relative min-h-[44px] rounded-[12px] px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                      active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="flightFilterTab"
                        transition={SPRING_CONTROL}
                        className="absolute inset-0 z-0 rounded-[12px] border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Aerospace Flight Tiles */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {filteredFlights.map((f) => {
            const active = f.id === activeFlight.id;
            const hasCatch = f.boosterResult === 'catch' || f.shipResult === 'catch';
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedFlightId(f.id)}
                className={`group flex min-h-[88px] flex-col justify-between rounded-[16px] border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                  active
                    ? 'border-[#7DD3FC] bg-[#7DD3FC]/14 shadow-[0_0_24px_rgba(125,211,252,0.18)]'
                    : f.milestone
                      ? 'border-[#C084FC]/35 bg-[#C084FC]/[0.07] hover:border-[#C084FC]/60'
                      : 'border-white/[0.08] bg-[#0D0F15] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[12px]">
                  <span className="font-bold text-white">{f.code}</span>
                  {hasCatch && <CheckCircle2 className="h-3.5 w-3.5 text-[#7DD3FC]" />}
                </div>
                <div className="space-y-1">
                  <div className="font-mono-tech text-[10.5px] text-[#A1A1AA]">{f.vehicle}</div>
                  {f.milestone ? (
                    <div className="truncate text-[11px] font-medium text-[#E9D5FF]">
                      {f.milestone}
                    </div>
                  ) : (
                    <div className="font-mono-tech text-[10px] text-white/40">{f.block}</div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Visual Dossier Card Paired With Relevant Real SpaceX Photograph */}
        <BorderGlowCard className="mt-6 p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlight.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_APPLE }}
              className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
            >
              {/* Left 6 Cols: Real SpaceX Archive Photo Plate */}
              <div className="lg:col-span-6">
                <CinemaMediaPlate
                  src={activeFlightPhoto.src}
                  videoSrc={
                    activeFlight.id === 16
                      ? MEDIA_VIDEOS.heroStarship?.src
                      : activeFlight.id === 5
                        ? MEDIA_VIDEOS.starshipFlight?.src
                        : undefined
                  }
                  title={`${activeFlight.code} · ${activeFlight.vehicle}`}
                  subtitle={activeFlightPhoto.enTitle}
                  tag={activeFlightPhoto.tag}
                  aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[300px]"
                  objectPosition={activeFlightPhoto.objectPosition}
                  onOpenLightbox={() =>
                    setLightboxItem({
                      src: activeFlightPhoto.src,
                      videoSrc:
                        activeFlight.id === 16
                          ? MEDIA_VIDEOS.heroStarship?.src
                          : activeFlight.id === 5
                            ? MEDIA_VIDEOS.starshipFlight?.src
                            : undefined,
                      title: `${activeFlight.code} · ${activeFlight.headline}`,
                      tag: `${activeFlight.block} // ${activeFlight.date}`,
                      credit: `${activeFlightPhoto.credit} · ${activeFlightPhoto.enTitle}`,
                    })
                  }
                />
              </div>

              {/* Right 6 Cols: Aerospace Dossier Readout */}
              <div className="flex flex-col justify-between gap-6 p-2 sm:p-4 lg:col-span-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[12px]">
                    <span className="rounded-full border border-[#7DD3FC]/35 bg-[#7DD3FC]/15 px-3 py-0.5 font-semibold text-[#7DD3FC]">
                      {activeFlight.code}
                    </span>
                    <span className="text-white">{activeFlight.vehicle}</span>
                    <span className="text-white/25">/</span>
                    <span className="text-[#A1A1AA]">{activeFlight.date}</span>
                    <span className="text-white/25">/</span>
                    <span className="text-[#C084FC]">{activeFlight.block}</span>
                  </div>

                  {activeFlight.milestone && (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#C084FC]/40 bg-[#C084FC]/14 px-3 py-1 font-mono-tech text-[11px] tracking-[0.12em] text-[#E9D5FF]">
                      MILESTONE // {activeFlight.milestone}
                    </div>
                  )}

                  <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-white sm:text-[30px]">
                    {activeFlight.headline}
                  </h3>
                </div>

                {/* Booster & Ship Recovery Outcome Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="obsidian-inset flex flex-col justify-between gap-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="editorial-kicker text-[9.5px] text-white/45">
                        SUPER HEAVY BOOSTER
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono-tech text-[10px] uppercase ${statusTone(
                          activeFlight.boosterResult
                        )}`}
                      >
                        {activeFlight.boosterResult}
                      </span>
                    </div>
                    <div className="text-[16px] font-semibold text-white">
                      {activeFlight.boosterLabel}
                    </div>
                  </div>

                  <div className="obsidian-inset flex flex-col justify-between gap-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="editorial-kicker text-[9.5px] text-white/45">
                        STARSHIP UPPER STAGE
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono-tech text-[10px] uppercase ${statusTone(
                          activeFlight.shipResult
                        )}`}
                      >
                        {activeFlight.shipResult}
                      </span>
                    </div>
                    <div className="text-[16px] font-semibold text-white">
                      {activeFlight.shipLabel}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </BorderGlowCard>
      </RevealSection>

      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </PageTransition>
  );
};
