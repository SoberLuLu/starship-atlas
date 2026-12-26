import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, Cpu, Flame, Gauge, Maximize2, Zap } from 'lucide-react';
import { MEDIA_PHOTOS, MEDIA_VIDEOS } from '../data/mediaManifest';
import {
  ENGINE_FIRE_MODES,
  FFSC_NODES,
  RAPTOR_GENERATIONS,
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
} from '../components/MotionPrimitives';

/** Compute polar coordinates for SpaceX livestream 33-booster + 6-ship geometric engine dots */
function buildBoosterDots() {
  const dots: { x: number; y: number; ring: 'outer' | 'mid' | 'center' }[] = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
    dots.push({ x: Number((100 + Math.cos(a) * 74).toFixed(2)), y: Number((100 + Math.sin(a) * 74).toFixed(2)), ring: 'outer' });
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    dots.push({ x: Number((100 + Math.cos(a) * 46).toFixed(2)), y: Number((100 + Math.sin(a) * 46).toFixed(2)), ring: 'mid' });
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
    dots.push({ x: Number((100 + Math.cos(a) * 18).toFixed(2)), y: Number((100 + Math.sin(a) * 18).toFixed(2)), ring: 'center' });
  }
  return dots;
}

function buildShipDots() {
  const dots: { x: number; y: number; kind: 'rvac' | 'sl'; r: number }[] = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 - Math.PI / 2 + Math.PI / 3;
    dots.push({
      x: Number((100 + Math.cos(a) * 52).toFixed(2)),
      y: Number((100 + Math.sin(a) * 52).toFixed(2)),
      kind: 'rvac',
      r: 22,
    });
  }
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
    dots.push({
      x: Number((100 + Math.cos(a) * 20).toFixed(2)),
      y: Number((100 + Math.sin(a) * 20).toFixed(2)),
      kind: 'sl',
      r: 10,
    });
  }
  return dots;
}

const BOOSTER_DOTS = buildBoosterDots();
const SHIP_DOTS = buildShipDots();

export const RaptorPage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedGenId, setSelectedGenId] = useState<'r1' | 'r2' | 'r3'>('r3');
  const [fireModeId, setFireModeId] = useState(ENGINE_FIRE_MODES[0].id);
  const [lightboxItem, setLightboxItem] = useState<MediaLightboxItem | null>(null);

  const gen = RAPTOR_GENERATIONS.find((g) => g.id === selectedGenId) || RAPTOR_GENERATIONS[2];
  const fireMode = ENGINE_FIRE_MODES.find((m) => m.id === fireModeId) || ENGINE_FIRE_MODES[0];

  const isBoosterDotLit = (ring: 'outer' | 'mid' | 'center') => {
    if (fireMode.boosterActive === 'all33') return true;
    if (fireMode.boosterActive === 'inner13') return ring === 'mid' || ring === 'center';
    if (fireMode.boosterActive === 'center3') return ring === 'center';
    return false;
  };

  const isShipDotLit = (kind: 'rvac' | 'sl') => {
    if (fireMode.shipActive === 'all6') return true;
    if (fireMode.shipActive === 'rvac3') return kind === 'rvac';
    if (fireMode.shipActive === 'center3') return kind === 'sl';
    return false;
  };

  const raptorVideo = MEDIA_VIDEOS.raptorFire;

  const openPhotoLightbox = (photo: typeof MEDIA_PHOTOS.raptorHardware) => {
    setLightboxItem({
      src: photo.src,
      title: photo.title,
      tag: photo.tag,
      credit: `${photo.credit} · ${photo.enTitle}`,
    });
  };

  return (
    <PageTransition chapterCode="03" chapterLabel="RAPTOR 3">
      {/* ================================================================
          BAND 1: FULL-SCREEN OFFICIAL SPACEX RAPTOR 3 360° STUDIO VIDEO HERO
         ================================================================ */}
      <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#050508]">
        <CinemaVideoStage
          videoSrc={raptorVideo?.src}
          posterSrc={MEDIA_PHOTOS.raptorStudio.src}
          alt="SpaceX Raptor 3 Sea Level 360° Studio Turntable"
          showControls={true}
          className="absolute inset-0 h-full w-full"
          imgClassName="object-center"
          overlayClassName="bg-gradient-to-r from-[#050508]/95 via-[#050508]/55 to-[#050508]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/65"
        />

        {/* Top Spacer + Asymmetric Bold Typography */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-4 pb-10 pt-28 sm:px-6 sm:pt-36">
          <div className="max-w-[740px] space-y-6">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_APPLE }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="editorial-kicker text-[#C084FC]">CHAPTER 03 // RAPTOR 3</span>
              <span className="h-[1px] w-8 bg-white/20" />
              <span className="hud-glass editorial-kicker rounded-full px-3 py-1 text-[10px] text-[#E4E4E7]">
                FFSC · METHALOX · ZERO SHIELD
              </span>
            </motion.div>

            <BlurText text="猛禽 3 代 · 350 BAR" className="display-hero text-titanium" />

            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EASE_APPLE }}
              className="font-mono-tech max-w-[54ch] text-[13.5px] tracking-[0.04em] text-[#C4C4CE] sm:text-[15px]"
            >
              全流量分级燃烧液氧甲烷引擎 · 3D 打印内嵌流路 · 主动液冷零防热罩
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_APPLE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MovingBorderButton
                onClick={() => {
                  document.getElementById('raptor-matrix')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Flame className="h-4 w-4 text-[#C084FC]" />
                <span>性能矩阵与 33+6 点火台</span>
                <ArrowDown className="h-4 w-4" />
              </MovingBorderButton>

              {raptorVideo && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: MEDIA_PHOTOS.raptorStudio.src,
                      videoSrc: raptorVideo.src,
                      title: raptorVideo.title,
                      tag: raptorVideo.tag,
                      credit: `${raptorVideo.credit} · ${raptorVideo.enTitle}`,
                    })
                  }
                  className="hud-glass inline-flex min-h-[48px] items-center gap-2.5 rounded-[16px] px-5 text-[14px] font-medium text-white/90 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Maximize2 className="h-4 w-4 text-[#7DD3FC]" />
                  <span>全屏 360° 真机视频</span>
                </button>
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom Razor-Thin 4-Cell Telemetry Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 sm:pb-20">
          <div className="hud-glass grid grid-cols-2 divide-x divide-y divide-white/[0.08] overflow-hidden rounded-[20px] sm:grid-cols-4 sm:divide-y-0">
            {[
              { kicker: 'SEA LEVEL THRUST', label: '海平面推力', value: 280, suffix: '+ tf' },
              { kicker: 'CHAMBER PRESSURE', label: '主燃烧室压', value: 350, suffix: ' bar' },
              { kicker: 'ENGINE DRY MASS', label: '单机干重', value: 1525, suffix: ' kg' },
              { kicker: 'EXTERNAL SHIELD', label: '外部防热盾', value: 0, suffix: ' kg 热盾' },
            ].map((stat) => (
              <div key={stat.kicker} className="px-5 py-4 sm:px-6 sm:py-5">
                <div className="editorial-kicker text-[9.5px] text-white/45">{stat.kicker}</div>
                <div className="mt-2 font-mono-tech text-[24px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[30px]">
                  <CountUpMetric value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-[12px] text-[#A1A1AA]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 2: REAL 4K HARDWARE GALLERY STRIP (MCGREGOR + 33-NOZZLE + B19)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <span className="editorial-kicker text-[#7DD3FC]">
              HARDWARE PLATES // REAL SPACEX 4K ARCHIVE
            </span>
            <h2 className="display-section text-titanium">实体真机 · 从麦格雷戈到 33 机齐燃</h2>
          </div>
          <span className="font-mono-tech text-[12px] tracking-[0.14em] text-white/45">
            CLICK ANY PLATE TO INSPECT 4K
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary Asymmetric Left 4K Plate: Raptor 3 SN1 at McGregor */}
          <div className="lg:col-span-7">
            <CinemaMediaPlate
              src={MEDIA_PHOTOS.raptorHardware.src}
              title={MEDIA_PHOTOS.raptorHardware.title}
              subtitle="350 bar · 3D 打印内嵌流路 · 麦格雷戈测试台 SN1 实体真机"
              tag={MEDIA_PHOTOS.raptorHardware.tag}
              aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[540px]"
              objectPosition={MEDIA_PHOTOS.raptorHardware.objectPosition}
              onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.raptorHardware)}
            />
          </div>

          {/* Stacked Right 5-Col Plates: 33-Nozzle Ignition + Booster 19 Static Fire */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <CinemaMediaPlate
              src={MEDIA_PHOTOS.raptorFire.src}
              title={MEDIA_PHOTOS.raptorFire.title}
              subtitle="8,400+ tf · 33 台液氧甲烷引擎电蓝马赫激波环"
              tag={MEDIA_PHOTOS.raptorFire.tag}
              aspectClass="aspect-[16/10]"
              objectPosition={MEDIA_PHOTOS.raptorFire.objectPosition}
              onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.raptorFire)}
            />
            <CinemaMediaPlate
              src={MEDIA_PHOTOS.boosterStaticFire.src}
              title={MEDIA_PHOTOS.boosterStaticFire.title}
              subtitle="Starbase Pad 2 · V3 超重助推器全推力静态点火"
              tag={MEDIA_PHOTOS.boosterStaticFire.tag}
              aspectClass="aspect-[16/10]"
              objectPosition={MEDIA_PHOTOS.boosterStaticFire.objectPosition}
              onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.boosterStaticFire)}
            />
          </div>
        </div>
      </RevealSection>

      {/* ================================================================
          BAND 3: RAPTOR 1 -> 2 -> 3 MATRIX + FFSC 4-NODE TELEMETRY STRIP
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-24">
        <div id="raptor-matrix" className="scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 editorial-kicker text-[#C084FC]">
                <Gauge className="h-3.5 w-3.5" />
                GENERATIONAL EVOLUTION // R1 → R2 → R3
              </span>
              <h2 className="display-section text-titanium">三代猛禽性能矩阵</h2>
            </div>

            {/* Concentric Pill Switcher */}
            <div
              role="tablist"
              aria-label="选择猛禽发动机世代"
              className="inline-flex rounded-[16px] border border-white/10 bg-[#0D0F15] p-1"
            >
              {RAPTOR_GENERATIONS.map((g) => {
                const active = g.id === selectedGenId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGenId(g.id)}
                    className={`relative min-h-[44px] rounded-[12px] px-4 font-mono-tech text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] sm:px-5 ${
                      active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="raptorGenTab"
                        transition={SPRING_CONTROL}
                        className="absolute inset-0 z-0 rounded-[12px] border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    )}
                    <span className="relative z-10">{g.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <BorderGlowCard accentColor="rgba(192, 132, 252, 0.16)" className="p-6 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={gen.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_APPLE }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Left Titanium Spec Monument */}
                <div className="space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11.5px]">
                    <span className="rounded-full border border-[#C084FC]/35 bg-[#C084FC]/12 px-2.5 py-0.5 text-[#E9D5FF]">
                      {gen.tag}
                    </span>
                    <span className="text-white/45">{gen.year}</span>
                  </div>

                  <div>
                    <div className="editorial-kicker text-[10px] text-white/45">{gen.en}</div>
                    <h3 className="mt-1 text-[30px] font-semibold tracking-[-0.03em] text-white sm:text-[36px]">
                      {gen.name}
                    </h3>
                  </div>

                  <div className="obsidian-inset flex items-end justify-between p-4 sm:p-5">
                    <div>
                      <div className="editorial-kicker text-[9.5px] text-white/45">
                        THRUST-TO-WEIGHT
                      </div>
                      <div className="mt-1 text-[12px] text-[#A1A1AA]">海平面推重比</div>
                    </div>
                    <div className="display-metric text-titanium-accent font-mono-tech">
                      {gen.twr}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="obsidian-inset p-3.5">
                      <div className="editorial-kicker text-[9.5px] text-white/45">DRY MASS</div>
                      <div className="mt-1.5 font-mono-tech text-[19px] font-semibold text-white">
                        {gen.engineMassKg.toLocaleString()} kg
                      </div>
                    </div>
                    <div className="obsidian-inset p-3.5">
                      <div className="editorial-kicker text-[9.5px] text-white/45">
                        WITH SHIELDING
                      </div>
                      <div className="mt-1.5 font-mono-tech text-[19px] font-semibold text-[#7DD3FC]">
                        {gen.totalWithHardwareKg.toLocaleString()} kg
                      </div>
                    </div>
                  </div>

                  <p className="font-mono-tech text-[13px] text-[#C4C4CE]">{gen.note}</p>
                </div>

                {/* Right GPU scaleX Telemetry Bars */}
                <div className="flex flex-col justify-center gap-6 lg:col-span-7 lg:border-l lg:border-white/[0.08] lg:pl-8">
                  {[
                    {
                      kicker: 'THRUST // 海平面推力',
                      valText: `${gen.thrustTf} tf`,
                      ratio: gen.thrustTf / 320,
                      grad: 'from-[#7DD3FC] to-[#38BDF8]',
                    },
                    {
                      kicker: 'PRESSURE // 主燃烧室压力',
                      valText: `${gen.pressureBar} bar`,
                      ratio: gen.pressureBar / 360,
                      grad: 'from-[#C084FC] to-[#A855F7]',
                    },
                    {
                      kicker: 'DRY MASS // 系统总重（越轻越强）',
                      valText: `${gen.totalWithHardwareKg.toLocaleString()} kg`,
                      ratio: gen.totalWithHardwareKg / 3800,
                      grad: 'from-[#E4E4E7] to-[#71717A]',
                    },
                    {
                      kicker: 'ISP // 海平面比冲',
                      valText: `${gen.ispSec} s`,
                      ratio: (gen.ispSec - 280) / 80,
                      grad: 'from-[#7DD3FC] to-[#C084FC]',
                    },
                  ].map((bar) => (
                    <div key={bar.kicker} className="space-y-2.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="editorial-kicker text-[10.5px] text-[#A1A1AA]">
                          {bar.kicker}
                        </span>
                        <span className="font-mono-tech text-[18px] font-semibold text-white">
                          {bar.valText}
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
                        <motion.div
                          initial={false}
                          animate={{ scaleX: Math.min(1, Math.max(0.06, bar.ratio)) }}
                          transition={{ duration: 0.5, ease: EASE_APPLE }}
                          className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${bar.grad}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </BorderGlowCard>

          {/* Sleek Aerospace FFSC 4-Node Telemetry Readout Strip (ZERO cartoon flow boxes!) */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-2 editorial-kicker text-[10.5px] text-[#7DD3FC]">
                <Zap className="h-3.5 w-3.5" />
                FULL-FLOW STAGED COMBUSTION // 4-NODE TELEMETRY
              </span>
              <span className="font-mono-tech hidden text-[11px] tracking-[0.14em] text-white/35 sm:inline">
                LOX + CH4 GAS-GAS INJECTION
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FFSC_NODES.map((node) => {
                const accentHex =
                  node.accent === 'cyan'
                    ? '#7DD3FC'
                    : node.accent === 'violet'
                      ? '#C084FC'
                      : '#FAFAFA';
                return (
                  <div
                    key={node.id}
                    className="obsidian-card flex flex-col justify-between gap-4 p-5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className="font-mono-tech text-[11px] font-semibold tracking-[0.16em]"
                          style={{ color: accentHex }}
                        >
                          NODE {node.step}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: accentHex,
                            boxShadow: `0 0 12px ${accentHex}`,
                          }}
                        />
                      </div>
                      <div className="text-[18px] font-semibold tracking-[-0.02em] text-white">
                        {node.title}
                      </div>
                      <div className="font-mono-tech text-[10px] tracking-[0.14em] text-white/40">
                        {node.en}
                      </div>
                    </div>

                    <div className="space-y-3 border-t border-white/[0.07] pt-3.5">
                      <div className="flex items-center justify-between font-mono-tech text-[12.5px]">
                        <span className="text-white/85">{node.temp}</span>
                        <span style={{ color: accentHex }}>{node.pressure}</span>
                      </div>
                      <p className="text-[12.5px] leading-snug text-[#A1A1AA]">{node.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* ================================================================
          BAND 4: BROADCAST-GRADE 33 + 6 ENGINE CLUSTER IGNITION CONSOLE
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 editorial-kicker text-[#7DD3FC]">
              <Cpu className="h-3.5 w-3.5" />
              33 + 6 CLUSTER SEQUENCER // BROADCAST CONSOLE
            </span>
            <h2 className="display-section text-titanium">全箭 39 机点火控制台</h2>
          </div>

          <div
            role="tablist"
            aria-label="切换引擎点火模式"
            className="flex flex-wrap gap-1.5 rounded-[16px] border border-white/10 bg-[#0D0F15] p-1"
          >
            {ENGINE_FIRE_MODES.map((m) => {
              const active = m.id === fireModeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFireModeId(m.id)}
                  className={`relative min-h-[44px] rounded-[12px] px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] sm:px-4 ${
                    active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="engineFireModePill"
                      transition={SPRING_CONTROL}
                      className="absolute inset-0 z-0 rounded-[12px] border border-[#7DD3FC]/40 bg-[#7DD3FC]/15"
                    />
                  )}
                  <span className="relative z-10">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Real 33-Engine Ignition Photograph Anchor */}
          <div className="lg:col-span-5">
            <div className="relative h-full">
              <CinemaMediaPlate
                src={MEDIA_PHOTOS.raptorFire.src}
                title={fireMode.label}
                subtitle={`${fireMode.en} · ${fireMode.thrustPct}`}
                tag={`ACTIVE // ${fireMode.activeCountLabel}`}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[430px]"
                objectPosition="50% 38%"
                onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.raptorFire)}
              />
            </div>
          </div>

          {/* Right SpaceX Livestream 33+6 Geometric Engine Dot Console */}
          <BorderGlowCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#7DD3FC] shadow-[0_0_10px_#7DD3FC]" />
                <span className="editorial-kicker text-[#7DD3FC]">{fireMode.en}</span>
              </div>
              <span className="font-mono-tech rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[12px] font-semibold text-white">
                {fireMode.activeCountLabel} · {fireMode.thrustPct}
              </span>
            </div>

            {/* Iconic SpaceX Livestream Minimalist Engine Discs */}
            <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Super Heavy 33 Disc */}
              <div className="obsidian-inset flex flex-col items-center p-5">
                <svg
                  viewBox="0 0 200 200"
                  className="h-48 w-48 sm:h-52 sm:w-52"
                  aria-label="超重助推器 33 台引擎状态圆盘"
                >
                  <circle
                    cx={100}
                    cy={100}
                    r={90}
                    fill="#06080E"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth={1.5}
                  />
                  <circle
                    cx={100}
                    cy={100}
                    r={60}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 4"
                    strokeWidth={1}
                  />
                  {BOOSTER_DOTS.map((d, i) => {
                    const lit = isBoosterDotLit(d.ring);
                    const activeColor = d.ring === 'outer' ? '#FAFAFA' : '#7DD3FC';
                    return (
                      <motion.circle
                        key={i}
                        cx={d.x}
                        cy={d.y}
                        r={d.ring === 'center' ? 7.2 : 6.2}
                        initial={false}
                        animate={{
                          fill: lit ? activeColor : '#171B28',
                          opacity: lit ? 1 : 0.42,
                        }}
                        transition={{ duration: 0.2 }}
                        style={
                          lit
                            ? { filter: `drop-shadow(0 0 6px ${activeColor})` }
                            : undefined
                        }
                      />
                    );
                  })}
                </svg>
                <div className="mt-3 font-mono-tech text-[12px] tracking-[0.16em] text-white">
                  SUPER HEAVY · 33
                </div>
                <div className="mt-1 font-mono-tech text-[11px] text-[#8A8A98]">
                  OUTER 20 + MID 10 + CTR 3
                </div>
              </div>

              {/* Starship 6 Disc */}
              <div className="obsidian-inset flex flex-col items-center p-5">
                <svg
                  viewBox="0 0 200 200"
                  className="h-48 w-48 sm:h-52 sm:w-52"
                  aria-label="星舰上面级 6 台引擎状态圆盘"
                >
                  <circle
                    cx={100}
                    cy={100}
                    r={90}
                    fill="#06080E"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth={1.5}
                  />
                  {SHIP_DOTS.map((d, i) => {
                    const lit = isShipDotLit(d.kind);
                    const strokeColor = d.kind === 'rvac' ? '#C084FC' : '#FFFFFF';
                    const fillColor =
                      d.kind === 'rvac' ? 'rgba(192,132,252,0.34)' : '#7DD3FC';
                    return (
                      <motion.circle
                        key={i}
                        cx={d.x}
                        cy={d.y}
                        r={d.r}
                        strokeWidth={1.8}
                        initial={false}
                        animate={{
                          fill: lit ? fillColor : 'rgba(23,27,40,0.45)',
                          stroke: lit ? strokeColor : 'rgba(255,255,255,0.16)',
                        }}
                        transition={{ duration: 0.2 }}
                        style={
                          lit
                            ? {
                                filter: `drop-shadow(0 0 8px ${
                                  d.kind === 'rvac' ? '#C084FC' : '#7DD3FC'
                                })`,
                              }
                            : undefined
                        }
                      />
                    );
                  })}
                </svg>
                <div className="mt-3 font-mono-tech text-[12px] tracking-[0.16em] text-white">
                  STARSHIP · 3 RVAC + 3 SL
                </div>
                <div className="mt-1 font-mono-tech text-[11px] text-[#8A8A98]">
                  3 VACUUM + 3 SEA LEVEL
                </div>
              </div>
            </div>

            {/* Terse Live Telemetry Callout Bar */}
            <div className="obsidian-inset flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
              <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#7DD3FC]">
                SEQ // {fireMode.id.toUpperCase()}
              </span>
              <span className="text-[13.5px] font-medium text-[#E4E4E7]">{fireMode.note}</span>
            </div>
          </BorderGlowCard>
        </div>
      </RevealSection>

      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </PageTransition>
  );
};
