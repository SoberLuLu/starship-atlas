import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ArrowDown,
  Film,
  Layers,
  Maximize2,
  Repeat,
  Video,
} from 'lucide-react';
import {
  HISTORY_ARCHIVE,
  MEDIA_PHOTOS,
  MEDIA_VIDEOS,
  MediaPhoto,
} from '../data/mediaManifest';
import {
  EVOLUTION_MILESTONES_SCALE,
  HISTORY_ERAS,
  HistoryEra,
} from '../data/starshipData';
import {
  BlurText,
  BorderGlowCard,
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
} from '../components/MotionPrimitives';

interface EraVisualConfig {
  watermarkYear: string;
  primaryPhoto: MediaPhoto;
  primaryLabel: string;
  altPhoto?: MediaPhoto;
  altLabel?: string;
  videoSrc?: string;
  videoBadge?: string;
}

const ERA_VISUALS: Record<string, EraVisualConfig> = {
  'era-01': {
    watermarkYear: '2016',
    primaryPhoto: MEDIA_PHOTOS.mk1Update,
    primaryLabel: 'Mk1 不锈钢发布会',
  },
  'era-02': {
    watermarkYear: '2019',
    primaryPhoto: MEDIA_PHOTOS.starhopper,
    primaryLabel: 'Starhopper 150m 首跃',
  },
  'era-03': {
    watermarkYear: '2021',
    primaryPhoto: MEDIA_PHOTOS.sn15Landing,
    primaryLabel: 'SN15 软着陆',
    altPhoto: MEDIA_PHOTOS.sn8Flight,
    altLabel: 'SN8 12.5km 首飞',
  },
  'era-04': {
    watermarkYear: '2023',
    primaryPhoto: MEDIA_PHOTOS.ift1Liftoff,
    primaryLabel: 'IFT-02 33 机齐燃',
    altPhoto: MEDIA_PHOTOS.earlyStarbase,
    altLabel: '2022 S20+B4 合体',
  },
  'era-05': {
    watermarkYear: '2024',
    primaryPhoto: MEDIA_PHOTOS.boosterCatch,
    primaryLabel: '筷子捕箭航拍实景',
    videoSrc: MEDIA_VIDEOS.starshipFlight?.src,
    videoBadge: 'LIVE DRONE // MECHAZILLA CATCH',
  },
  'era-06': {
    watermarkYear: '2026',
    primaryPhoto: MEDIA_PHOTOS.shipCatch,
    primaryLabel: 'Flight 16 点火与双回收',
    videoSrc: MEDIA_VIDEOS.heroStarship?.src,
    videoBadge: 'LIVE FOOTAGE // FLIGHT 16',
  },
};

const SCALE_VEHICLE_PHOTOS: Record<string, MediaPhoto> = {
  'scale-2019': MEDIA_PHOTOS.starhopper,
  'scale-2021': MEDIA_PHOTOS.sn15Landing,
  'scale-2023': MEDIA_PHOTOS.ift1Liftoff,
  'scale-2025': MEDIA_PHOTOS.boosterCatch,
  'scale-2026': MEDIA_PHOTOS.shipCatch,
};

const HERO_SUMMARY_STRIP: {
  code: string;
  label: string;
  prefix: string;
  countTo?: number;
  decimals?: number;
  suffix?: string;
  staticValue?: string;
}[] = [
  { code: '01', label: '十年迭代', prefix: '', staticValue: '2016 → 2026' },
  { code: '02', label: '箭体跃迁', prefix: '39 m → ', countTo: 124.4, decimals: 1, suffix: ' m' },
  { code: '03', label: '猛禽集群', prefix: '1 → ', countTo: 39, decimals: 0, suffix: ' 台' },
  { code: '04', label: '高度跨越', prefix: '150 m → ', countTo: 275, decimals: 0, suffix: ' km' },
];

interface EraScrollActProps {
  era: HistoryEra;
  visual: EraVisualConfig;
  isActive: boolean;
  useAltPhoto: boolean;
  onActivate: (id: string) => void;
  onToggleAlt: (id: string) => void;
  onOpenLightbox: (photo: MediaPhoto, videoSrc?: string) => void;
}

const EraScrollAct: React.FC<EraScrollActProps> = ({
  era,
  visual,
  isActive,
  useAltPhoto,
  onActivate,
  onToggleAlt,
  onOpenLightbox,
}) => {
  const actRef = useRef<HTMLDivElement>(null);
  const inCenterBand = useInView(actRef, { margin: '-42% 0px -42% 0px' });

  useEffect(() => {
    if (inCenterBand) {
      onActivate(era.id);
    }
  }, [inCenterBand, era.id, onActivate]);

  const activePhoto =
    useAltPhoto && visual.altPhoto ? visual.altPhoto : visual.primaryPhoto;

  return (
    <div
      id={`act-${era.id}`}
      ref={actRef}
      className="relative flex min-h-[420px] flex-col justify-center py-6 lg:min-h-[58vh] lg:py-8"
    >
      {/* Spine Beacon Node */}
      <span
        aria-hidden="true"
        className={`absolute -left-6 top-1/2 z-10 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 sm:-left-8 ${
          isActive
            ? 'scale-110 border-[#7DD3FC] bg-[#050508] shadow-[0_0_18px_rgba(125,211,252,0.9)]'
            : 'border-white/25 bg-[#090B11]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
            isActive ? 'bg-[#7DD3FC]' : 'bg-white/30'
          }`}
        />
      </span>

      {/* Clickable Era Narrative Plate */}
      <article
        tabIndex={0}
        onClick={() => onActivate(era.id)}
        onKeyDown={(e) => {
          if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onActivate(era.id);
          }
        }}
        className={`group cursor-pointer rounded-[22px] border p-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] sm:p-6 ${
          isActive
            ? 'border-[#7DD3FC]/45 bg-gradient-to-b from-[#111524]/92 to-[#090B11]/98 shadow-[inset_0_1px_0_rgba(125,211,252,0.28),0_24px_60px_-28px_rgba(125,211,252,0.22)] opacity-100'
            : 'border-white/[0.08] bg-[#0A0C12]/78 opacity-100 hover:border-white/20 lg:opacity-55 lg:hover:opacity-88'
        }`}
      >
        {/* Top Kicker Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.16em]">
            <span className={isActive ? 'font-semibold text-[#7DD3FC]' : 'text-white/55'}>
              {era.code}
            </span>
            <span className="text-white/25">//</span>
            <span className="text-white/85">{era.period}</span>
          </div>

          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.14em] ${
              isActive
                ? 'border-[#C084FC]/45 bg-[#C084FC]/14 text-[#E9D5FF]'
                : 'border-white/12 bg-white/[0.04] text-white/55'
            }`}
          >
            {era.badge}
          </span>
        </div>

        {/* Title & Single-Line Punchy Caption */}
        <div className="mt-3.5 space-y-1.5">
          <div className="editorial-kicker text-[10px] text-white/45">{era.en}</div>
          <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.025em] text-white sm:text-[26px]">
            {era.title}
          </h3>
          <p className="text-[14px] leading-snug text-[#C4C4CE]">{era.caption}</p>
        </div>

        {/* Mobile / Tablet Inline Visual Plate (< lg) */}
        <div
          className="mt-4 space-y-2.5 lg:hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <CinemaMediaPlate
            src={activePhoto.src}
            videoSrc={!useAltPhoto ? visual.videoSrc : undefined}
            title={activePhoto.title}
            subtitle={activePhoto.enTitle}
            tag={visual.videoBadge && !useAltPhoto ? visual.videoBadge : activePhoto.tag}
            aspectClass="aspect-[16/10]"
            objectPosition={activePhoto.objectPosition}
            onOpenLightbox={() =>
              onOpenLightbox(activePhoto, !useAltPhoto ? visual.videoSrc : undefined)
            }
          />

          {visual.altPhoto && (
            <button
              type="button"
              onClick={() => onToggleAlt(era.id)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-white/12 bg-white/[0.04] px-3.5 font-mono-tech text-[11.5px] tracking-[0.08em] text-[#E4E4E7] transition-colors hover:border-[#7DD3FC]/50 hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
            >
              <Repeat className="h-3.5 w-3.5 text-[#7DD3FC]" />
              <span>
                切换底片：{useAltPhoto ? visual.primaryLabel : visual.altLabel}
              </span>
            </button>
          )}
        </div>

        {/* Compact 3-Spec Hairline Table */}
        <div className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.08]">
          {era.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-3 py-2 text-[12.5px]"
            >
              <span className="text-[#8A8A98]">{spec.label}</span>
              <span className="font-mono-tech text-right font-semibold text-white">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Terse Chronological Key Event Date Tags */}
        <div className="mt-4 space-y-2">
          {era.keyEvents.map((ev) => (
            <div
              key={`${ev.date}-${ev.label}`}
              className="flex items-baseline gap-2.5 text-[12.5px]"
            >
              <span className="font-mono-tech shrink-0 rounded-[6px] border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10.5px] font-medium text-[#7DD3FC]">
                {ev.date}
              </span>
              <span className="text-[#D4D4DC]">{ev.label}</span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
};

export const HistoryPage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeEraId, setActiveEraId] = useState<string>(HISTORY_ERAS[0].id);
  const [altPhotoByEra, setAltPhotoByEra] = useState<Record<string, boolean>>({});
  const [selectedScaleId, setSelectedScaleId] = useState<string>(
    EVOLUTION_MILESTONES_SCALE[EVOLUTION_MILESTONES_SCALE.length - 1].id
  );
  const [lightboxItem, setLightboxItem] = useState<MediaLightboxItem | null>(null);

  const spineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: spineProgress } = useScroll({
    target: spineRef,
    offset: ['start center', 'end center'],
  });
  const smoothSpineScale = useSpring(spineProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const activeEra =
    HISTORY_ERAS.find((e) => e.id === activeEraId) || HISTORY_ERAS[0];
  const activeVisual = ERA_VISUALS[activeEra.id] || ERA_VISUALS['era-01'];
  const isAltActive = Boolean(altPhotoByEra[activeEra.id] && activeVisual.altPhoto);
  const activeMonitorPhoto =
    isAltActive && activeVisual.altPhoto
      ? activeVisual.altPhoto
      : activeVisual.primaryPhoto;
  const activeMonitorVideo = !isAltActive ? activeVisual.videoSrc : undefined;

  const activeScale =
    EVOLUTION_MILESTONES_SCALE.find((item) => item.id === selectedScaleId) ||
    EVOLUTION_MILESTONES_SCALE[EVOLUTION_MILESTONES_SCALE.length - 1];
  const activeScalePhoto =
    SCALE_VEHICLE_PHOTOS[activeScale.id] || MEDIA_PHOTOS.shipCatch;

  const toggleEraAltPhoto = (eraId: string) => {
    setAltPhotoByEra((prev) => ({ ...prev, [eraId]: !prev[eraId] }));
  };

  const jumpToEra = (eraId: string) => {
    setActiveEraId(eraId);
    document
      .getElementById(`act-${eraId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const openPhotoLightbox = (photo: MediaPhoto, videoSrc?: string) => {
    setLightboxItem({
      src: photo.src,
      videoSrc,
      title: `${photo.title} · ${photo.enTitle}`,
      tag: photo.tag,
      credit: photo.credit,
    });
  };

  const scaleMetrics = [
    {
      id: 'height',
      label: '全箭高度',
      en: 'VEHICLE HEIGHT',
      rangeLabel: '39 m → 124.4 m',
      displayValue: `${activeScale.heightM} m`,
      ratio: Math.max(0.05, activeScale.heightM / 124.4),
      multiplier: `×${(activeScale.heightM / 39).toFixed(1)}`,
      barClass: 'from-[#7DD3FC] to-[#38BDF8]',
      accentText: 'text-[#7DD3FC]',
    },
    {
      id: 'engines',
      label: '猛禽数量',
      en: 'RAPTOR CLUSTER',
      rangeLabel: '1 → 39 台',
      displayValue: `${activeScale.engines} 台`,
      ratio: Math.max(0.04, activeScale.engines / 39),
      multiplier: `×${activeScale.engines}`,
      barClass: 'from-[#A5B4FC] to-[#7DD3FC]',
      accentText: 'text-[#BAE6FD]',
    },
    {
      id: 'thrust',
      label: '起飞推力',
      en: 'LIFTOFF THRUST',
      rangeLabel: '185 → 8,400+ tf',
      displayValue:
        activeScale.thrustTf >= 8400
          ? `${activeScale.thrustTf.toLocaleString('en-US')}+ tf`
          : `${activeScale.thrustTf.toLocaleString('en-US')} tf`,
      ratio: Math.max(0.04, activeScale.thrustTf / 8400),
      multiplier: `×${(activeScale.thrustTf / 185).toFixed(1)}`,
      barClass: 'from-[#7DD3FC] via-[#818CF8] to-[#C084FC]',
      accentText: 'text-[#E9D5FF]',
    },
    {
      id: 'altitude',
      label: '飞行高度',
      en: 'APOGEE ALTITUDE',
      rangeLabel: '0.15 → 275 km',
      displayValue: `${activeScale.maxAltKm} km`,
      ratio: Math.max(0.035, activeScale.maxAltKm / 275),
      multiplier: `×${Math.round(activeScale.maxAltKm / 0.15).toLocaleString('en-US')}`,
      barClass: 'from-[#C084FC] to-[#7DD3FC]',
      accentText: 'text-[#C084FC]',
    },
  ];

  return (
    <PageTransition chapterCode="06" chapterLabel="EVOLUTION">
      {/* ================================================================
          BAND 1: 100dvh FULL-BLEED HISTORICAL HERO (SN15 5.5K LANDING)
         ================================================================ */}
      <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#050508]">
        <div className="relative flex flex-1 flex-col justify-end overflow-hidden pb-12 pt-28 sm:pb-16">
          <CinemaVideoStage
            posterSrc={MEDIA_PHOTOS.sn15Landing.src}
            alt={MEDIA_PHOTOS.sn15Landing.alt}
            className="absolute inset-0 h-full w-full"
            imgClassName="object-[50%_35%]"
            overlayClassName="bg-gradient-to-t from-[#050508] via-[#050508]/32 to-[#050508]/58"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050508]/92 via-[#050508]/48 to-transparent"
          />

          {/* Single Atmospheric Light Source */}
          <Spotlight accent="cyan" className="z-[2]" />

          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-[860px] space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_APPLE }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-2 w-2 rounded-full bg-[#7DD3FC] shadow-[0_0_12px_#7DD3FC]" />
                <span className="editorial-kicker text-[#E4E4E7]">
                  CHAPTER 06 // EVOLUTION · 2016 – 2026
                </span>
              </motion.div>

              <div className="space-y-4">
                <BlurText
                  text="十年进化 · 从水塔到双回收"
                  className="display-hero text-titanium"
                />
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2, ease: EASE_APPLE }}
                  className="max-w-[60ch] text-[15px] tracking-[0.02em] text-[#C4C4CE] sm:text-[17px]"
                >
                  碳纤维推翻 · Starhopper 跃升 · SN15 翻滚着陆 · 16 飞轨道双捕获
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
                      .getElementById('era-scrollytelling')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>沿时间轴下潜 ↓</span>
                </MovingBorderButton>

                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('history-contact-sheet')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[16px] border border-white/15 bg-white/[0.04] px-5 text-[14.5px] font-medium text-[#E4E4E7] backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Film className="h-4 w-4 text-[#7DD3FC]" />
                  <span>12 张历史底片</span>
                  <ArrowDown className="h-3.5 w-3.5 text-white/60" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Razor-Thin 4-Column Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38, ease: EASE_APPLE }}
          className="relative z-10 border-y border-white/[0.09] bg-[#050508]/82 backdrop-blur-xl"
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-2 gap-px bg-white/[0.08] lg:grid-cols-4">
            {HERO_SUMMARY_STRIP.map((item) => (
              <div
                key={item.code}
                className="bg-[#050508] px-4 py-4 sm:px-6 sm:py-5 lg:px-8"
              >
                <div className="editorial-kicker text-[10px] text-white/45">
                  {item.code} // {item.label}
                </div>
                <div className="font-mono-tech mt-1.5 whitespace-nowrap text-[15.5px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[22px] lg:text-[26px]">
                  {item.staticValue ? (
                    item.staticValue
                  ) : (
                    <>
                      <span className="text-white/65">{item.prefix}</span>
                      <CountUpMetric
                        value={item.countTo ?? 0}
                        decimals={item.decimals ?? 0}
                        suffix={item.suffix ?? ''}
                      />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          BAND 2: STICKY SPLIT-SCREEN CINEMA SCROLLYTELLING (6 ERAS)
          Note: Zero overflow-hidden on ancestors so position:sticky stays rock-solid.
         ================================================================ */}
      <section
        id="era-scrollytelling"
        className="relative mx-auto max-w-[1380px] scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        {/* Section Header + Quick 6-Era Index Bar */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <span className="editorial-kicker text-[#7DD3FC]">
              01 // CHRONOLOGICAL SCROLLYTELLING · 6 ACTS
            </span>
            <h2 className="display-section text-titanium">六个工程跃迁时代</h2>
          </div>

          <div
            role="navigation"
            aria-label="快速跳转进化纪元"
            className="flex flex-wrap gap-1.5 rounded-[16px] border border-white/[0.09] bg-[#0A0C12] p-1.5"
          >
            {HISTORY_ERAS.map((era) => {
              const active = era.id === activeEra.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => jumpToEra(era.id)}
                  className={`relative flex min-h-[44px] items-center gap-1.5 rounded-[11px] px-3 font-mono-tech text-[11px] tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                    active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="eraIndexPill"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 z-0 rounded-[11px] border border-[#7DD3FC]/35 bg-[#7DD3FC]/14"
                    />
                  )}
                  <span className="relative z-10 text-[#7DD3FC]">
                    {era.code.replace('ERA ', '')}
                  </span>
                  <span className="relative z-10">
                    {ERA_VISUALS[era.id]?.watermarkYear}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split-Screen Cinema Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT STICKY CINEMA MONITOR (Desktop lg:col-span-7) */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24">
              <div className="cinema-crosshair relative h-[calc(100dvh-132px)] min-h-[540px] max-h-[760px] w-full overflow-hidden rounded-[24px] border border-white/[0.11] bg-[#050508] shadow-[0_32px_96px_-32px_rgba(0,0,0,0.95)]">
                {/* Active Era Crossfading Photo / Live Video Stage */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeEra.id}-${isAltActive ? 'alt' : 'primary'}`}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0.15, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0.15, scale: 0.992 }}
                    transition={{ duration: 0.48, ease: EASE_APPLE }}
                    className="absolute inset-0 h-full w-full"
                  >
                    {activeMonitorVideo ? (
                      <CinemaVideoStage
                        videoSrc={activeMonitorVideo}
                        posterSrc={activeMonitorPhoto.src}
                        alt={activeMonitorPhoto.alt}
                        className="absolute inset-0 h-full w-full"
                        overlayClassName="bg-gradient-to-t from-[#050508]/92 via-[#050508]/16 to-[#050508]/45"
                      />
                    ) : (
                      <>
                        <img
                          src={activeMonitorPhoto.src}
                          alt={activeMonitorPhoto.alt}
                          style={{ objectPosition: activeMonitorPhoto.objectPosition }}
                          className="ken-burns-slow h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/92 via-[#050508]/18 to-[#050508]/42"
                        />
                        <div
                          aria-hidden="true"
                          className="cinema-grain absolute inset-0"
                        />
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Top-Left Era Pill + Optional Alt-Photo Quick Toggle Pill */}
                <div className="absolute left-6 top-6 z-20 flex max-w-[calc(100%-210px)] flex-col items-start gap-2.5">
                  <div className="hud-glass flex items-center gap-2.5 rounded-full px-3.5 py-1.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeMonitorVideo
                          ? 'animate-pulse bg-[#7DD3FC] shadow-[0_0_10px_#7DD3FC]'
                          : 'bg-[#C084FC]'
                      }`}
                    />
                    <span className="editorial-kicker text-[10px] text-white/90">
                      {activeVisual.videoBadge && !isAltActive
                        ? activeVisual.videoBadge
                        : `${activeEra.code} // ${activeEra.period}`}
                    </span>
                  </div>

                  {activeVisual.altPhoto && (
                    <div
                      role="tablist"
                      aria-label="切换本纪元历史底片"
                      className="hud-glass inline-flex items-center gap-1 rounded-full p-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={!isAltActive}
                        onClick={() =>
                          setAltPhotoByEra((prev) => ({ ...prev, [activeEra.id]: false }))
                        }
                        className={`min-h-[40px] rounded-full px-3.5 font-mono-tech text-[11px] tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                          !isAltActive
                            ? 'bg-white font-semibold text-[#050508]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {activeVisual.primaryLabel}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isAltActive}
                        onClick={() =>
                          setAltPhotoByEra((prev) => ({ ...prev, [activeEra.id]: true }))
                        }
                        className={`min-h-[40px] rounded-full px-3.5 font-mono-tech text-[11px] tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                          isAltActive
                            ? 'bg-[#7DD3FC] font-semibold text-[#050508]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {activeVisual.altLabel}
                      </button>
                    </div>
                  )}
                </div>

                {/* Oversized Translucent Year Watermark (Top-Right) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-7 top-5 z-20 overflow-hidden"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeVisual.watermarkYear}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: 18, filter: 'blur(6px)' }
                      }
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: -14, filter: 'blur(4px)' }
                      }
                      transition={{ duration: 0.36, ease: EASE_APPLE }}
                      className="font-mono-tech select-none text-[76px] font-bold leading-none tracking-[-0.04em] text-white/[0.12] xl:text-[96px]"
                    >
                      {activeVisual.watermarkYear}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Razor-Thin Bottom .hud-glass Telemetry & Lightbox Bar */}
                <div className="hud-glass absolute inset-x-5 bottom-5 z-20 flex items-center justify-between gap-4 rounded-[16px] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="shrink-0 rounded-full border border-[#7DD3FC]/35 bg-[#7DD3FC]/14 px-2.5 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#7DD3FC]">
                      {activeEra.badge}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {activeMonitorVideo && (
                          <Video className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]" />
                        )}
                        <span className="truncate text-[14.5px] font-semibold tracking-[-0.015em] text-white">
                          {activeMonitorPhoto.title}
                        </span>
                      </div>
                      <div className="font-mono-tech truncate text-[11px] tracking-[0.06em] text-white/55">
                        {activeMonitorPhoto.enTitle} · {activeMonitorPhoto.credit}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openPhotoLightbox(activeMonitorPhoto, activeMonitorVideo)}
                    aria-label={`全屏查看 ${activeMonitorPhoto.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/85 transition-colors hover:border-[#7DD3FC]/60 hover:bg-[#7DD3FC]/15 hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SCROLL-LINKED SPINE (lg:col-span-5) */}
          <div ref={spineRef} className="relative pl-6 sm:pl-8 lg:col-span-5">
            {/* Static Track Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-[7px] top-10 w-[2px] rounded-full bg-white/[0.08]"
            />
            {/* GPU Scroll-Progress Glowing Cyan-Violet Laser Beam */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReduced ? 1 : smoothSpineScale }}
              className="pointer-events-none absolute bottom-10 left-[7px] top-10 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#7DD3FC] via-[#C084FC] to-[#7DD3FC] shadow-[0_0_16px_rgba(125,211,252,0.85)]"
            />

            <div className="space-y-4 lg:space-y-6">
              {HISTORY_ERAS.map((era) => (
                <EraScrollAct
                  key={era.id}
                  era={era}
                  visual={ERA_VISUALS[era.id]}
                  isActive={activeEra.id === era.id}
                  useAltPhoto={Boolean(altPhotoByEra[era.id])}
                  onActivate={setActiveEraId}
                  onToggleAlt={toggleEraAltPhoto}
                  onOpenLightbox={openPhotoLightbox}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 3: QUANTITATIVE HARDWARE ITERATION CURVE (2019 -> 2026)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 editorial-kicker text-[#C084FC]">
              <Layers className="h-3.5 w-3.5" />
              02 // QUANTITATIVE HARDWARE SCALE · 2019 → 2026
            </span>
            <h2 className="display-section text-titanium">硬件参数指数跃迁曲线</h2>
          </div>

          {/* 5-Milestone Interactive layoutId Tab Selector */}
          <div
            role="tablist"
            aria-label="选择硬件代际节点"
            className="grid grid-cols-2 gap-1 rounded-[16px] border border-white/[0.1] bg-[#0A0C12] p-1 sm:flex sm:flex-wrap"
          >
            {EVOLUTION_MILESTONES_SCALE.map((pt, idx) => {
              const active = pt.id === activeScale.id;
              return (
                <button
                  key={pt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedScaleId(pt.id)}
                  className={`relative min-h-[44px] rounded-[12px] px-3.5 font-mono-tech text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                    idx === EVOLUTION_MILESTONES_SCALE.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  } ${active ? 'text-white' : 'text-[#8A8A98] hover:text-white'}`}
                >
                  {active && (
                    <motion.span
                      layoutId="historyScaleTab"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 z-0 rounded-[12px] border border-white/15 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-1.5">
                    <span className={active ? 'text-[#7DD3FC]' : 'text-white/40'}>
                      {pt.year}
                    </span>
                    <span>{pt.vehicle}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <BorderGlowCard className="p-5 sm:p-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: 4 GPU scaleX Horizontal Aerospace Telemetry Bars */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              {scaleMetrics.map((metric) => (
                <div key={metric.id} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[15px] font-semibold text-white">
                        {metric.label}
                      </span>
                      <span className="editorial-kicker text-[9.5px] text-white/40">
                        {metric.en}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-3 font-mono-tech">
                      <span className="hidden text-[11px] text-white/40 sm:inline">
                        {metric.rangeLabel}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10.5px] text-white/75">
                        {metric.multiplier}
                      </span>
                      <span
                        className={`min-w-[92px] text-right text-[20px] font-bold tracking-[-0.03em] sm:text-[22px] ${metric.accentText}`}
                      >
                        {metric.displayValue}
                      </span>
                    </div>
                  </div>

                  {/* Horizontal GPU scaleX Aerospace Progress Track */}
                  <div className="relative h-3 w-full overflow-hidden rounded-full border border-white/[0.08] bg-white/[0.04]">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: metric.ratio }}
                      transition={{ duration: 0.5, ease: EASE_APPLE }}
                      className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${metric.barClass} shadow-[0_0_20px_rgba(125,211,252,0.45)]`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Right 5 Cols: Titanium Metric Callout + Recovery Badge + Real Vehicle Plate */}
            <div className="flex flex-col justify-between gap-5 rounded-[18px] border border-white/[0.08] bg-[#06080E]/85 p-5 sm:p-6 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScale.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_APPLE }}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="editorial-kicker text-[10px] text-[#7DD3FC]">
                        MILESTONE // {activeScale.year}
                      </span>
                      <span className="rounded-full border border-[#C084FC]/40 bg-[#C084FC]/14 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#E9D5FF]">
                        {activeScale.recovery}
                      </span>
                    </div>

                    <div>
                      <div className="text-titanium font-mono-tech text-[36px] font-bold leading-none tracking-[-0.045em] sm:text-[44px]">
                        {activeScale.vehicle}
                      </div>
                      <div className="mt-2 font-mono-tech text-[13px] tracking-[0.04em] text-[#A1A1AA]">
                        {activeScale.heightM} m · {activeScale.engines}× RAPTOR ·{' '}
                        {activeScale.thrustTf.toLocaleString('en-US')} tf ·{' '}
                        {activeScale.maxAltKm} km
                      </div>
                    </div>
                  </div>

                  {/* Clickable Real SpaceX Reference Thumbnail */}
                  <button
                    type="button"
                    onClick={() => openPhotoLightbox(activeScalePhoto)}
                    aria-label={`全屏查看 ${activeScale.label} 实拍照片`}
                    className="group relative block w-full overflow-hidden rounded-[14px] border border-white/12 bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                  >
                    <img
                      src={activeScalePhoto.src}
                      alt={activeScalePhoto.alt}
                      style={{ objectPosition: activeScalePhoto.objectPosition }}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-semibold text-white">
                          {activeScalePhoto.title}
                        </div>
                        <div className="font-mono-tech truncate text-[10px] tracking-[0.08em] text-white/60">
                          {activeScalePhoto.tag}
                        </div>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#050508]/75 text-white transition-colors group-hover:border-[#7DD3FC]/60 group-hover:text-[#7DD3FC]">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </BorderGlowCard>
      </RevealSection>

      {/* ================================================================
          BAND 4: CHRONOLOGICAL ARCHIVE CONTACT SHEET (12 REAL PHOTOS)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div id="history-contact-sheet" className="scroll-mt-24">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2.5">
              <span className="editorial-kicker text-[#7DD3FC]">
                03 // CHRONOLOGICAL CONTACT SHEET · 2019-08 → 2026-11
              </span>
              <h2 className="display-section text-titanium">历史底片实拍全览</h2>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0A0C12] px-4 py-2 font-mono-tech text-[11px] tracking-[0.12em] text-white/70">
              <Film className="h-3.5 w-3.5 text-[#7DD3FC]" />
              <span>{HISTORY_ARCHIVE.length} REAL PLATES · FULLSCREEN LIGHTBOX</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HISTORY_ARCHIVE.map((photo) => (
              <CinemaMediaPlate
                key={photo.id}
                src={photo.src}
                title={photo.title}
                subtitle={photo.enTitle}
                tag={photo.tag}
                aspectClass="aspect-[16/10]"
                objectPosition={photo.objectPosition}
                onOpenLightbox={() => openPhotoLightbox(photo)}
              />
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Fullscreen Media Lightbox Modal */}
      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </PageTransition>
  );
};
