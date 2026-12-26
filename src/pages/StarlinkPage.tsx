import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, Maximize2, Orbit, Satellite } from 'lucide-react';
import { MEDIA_PHOTOS, MEDIA_VIDEOS } from '../data/mediaManifest';
import { STARLINK_GENERATIONS } from '../data/starshipData';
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

export const StarlinkPage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedGenId, setSelectedGenId] = useState<'v1' | 'v15' | 'v2mini' | 'v3'>('v3');
  const [lightboxItem, setLightboxItem] = useState<MediaLightboxItem | null>(null);

  const gen = STARLINK_GENERATIONS.find((g) => g.id === selectedGenId) || STARLINK_GENERATIONS[3];
  const orbitVideo = MEDIA_VIDEOS.starlinkOrbit;

  const openPhotoLightbox = (photo: typeof MEDIA_PHOTOS.starlinkV3) => {
    setLightboxItem({
      src: photo.src,
      title: photo.title,
      tag: photo.tag,
      credit: `${photo.credit} · ${photo.enTitle}`,
    });
  };

  return (
    <PageTransition chapterCode="04" chapterLabel="STARLINK V3">
      {/* ================================================================
          BAND 1: 100VH FULL-BLEED REAL ORBITAL VIDEO & OFFICIAL STARLINK V3 HERO
         ================================================================ */}
      <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#050508]">
        <CinemaVideoStage
          videoSrc={orbitVideo?.src}
          posterSrc={MEDIA_PHOTOS.starlinkV3.src}
          alt="Starlink V3 orbital spacecraft & Starship hot-staging above Earth"
          showControls={true}
          className="absolute inset-0 h-full w-full"
          imgClassName="object-center"
          overlayClassName="bg-gradient-to-r from-[#050508]/95 via-[#050508]/60 to-[#050508]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/65"
        />

        {/* Hero Typography Overlay */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-4 pb-10 pt-28 sm:px-6 sm:pt-36">
          <div className="max-w-[780px] space-y-6">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_APPLE }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="editorial-kicker text-[#7DD3FC]">
                CHAPTER 04 // STARLINK V3
              </span>
              <span className="h-[1px] w-8 bg-white/20" />
              <span className="hud-glass editorial-kicker rounded-full px-3 py-1 text-[10px] text-[#E4E4E7]">
                STARSHIP EXCLUSIVE · 400 GBPS OPTICAL MESH
              </span>
            </motion.div>

            <BlurText text="星链 V3 · 1 TBPS 天基骨干" className="display-hero text-titanium" />

            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: EASE_APPLE }}
              className="font-mono-tech max-w-[56ch] text-[13.5px] tracking-[0.04em] text-[#C4C4CE] sm:text-[15px]"
            >
              2 吨级星舰专属卫星 · 35m+ 展开翼展 · 单发新增 60 Tbps 全球带宽
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_APPLE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MovingBorderButton
                onClick={() => {
                  document.getElementById('starlink-scale')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Orbit className="h-4 w-4 text-[#7DD3FC]" />
                <span>四代星链尺度对比</span>
                <ArrowDown className="h-4 w-4" />
              </MovingBorderButton>

              {orbitVideo && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: MEDIA_PHOTOS.orbitalArc.src,
                      videoSrc: orbitVideo.src,
                      title: orbitVideo.title,
                      tag: orbitVideo.tag,
                      credit: `${orbitVideo.credit} · ${orbitVideo.enTitle}`,
                    })
                  }
                  className="hud-glass inline-flex min-h-[48px] items-center gap-2.5 rounded-[16px] px-5 text-[14px] font-medium text-white/90 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                >
                  <Maximize2 className="h-4 w-4 text-[#7DD3FC]" />
                  <span>全屏入轨实拍</span>
                </button>
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom 3-Column Razor-Thin KPI HUD Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 sm:pb-20">
          <div className="hud-glass grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-[20px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              {
                kicker: 'PER-SATELLITE DOWNLINK',
                label: 'V3 单星下行吞吐',
                value: 1000,
                suffix: '+ Gbps',
              },
              {
                kicker: 'STARSHIP LAUNCH CAPACITY · 20× F9',
                label: '星舰单发新增带宽',
                value: 60,
                suffix: ' Tbps / 发',
              },
              {
                kicker: 'VLEO 340 KM ORBITAL SHELL',
                label: '端到端目标延迟',
                value: 20,
                suffix: ' ms',
              },
            ].map((stat) => (
              <div key={stat.kicker} className="px-6 py-5">
                <div className="editorial-kicker text-[9.5px] text-white/45">{stat.kicker}</div>
                <div className="mt-2 font-mono-tech text-[26px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[32px]">
                  <CountUpMetric value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-[12.5px] text-[#A1A1AA]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 2: REAL ORBITAL PHOTOGRAPHY SHOWCASE (3 BOLD PLATES + LIGHTBOX)
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <span className="editorial-kicker text-[#7DD3FC]">
              ORBITAL PLATES // REAL SPACECRAFT IMAGERY
            </span>
            <h2 className="display-section text-titanium">轨道真容 · V3 构型与星间激光网</h2>
          </div>
          <span className="font-mono-tech text-[12px] tracking-[0.14em] text-white/45">
            CLICK ANY PLATE FOR FULLSCREEN
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary Wide Plate: Official 2560x1440 Starlink V3 Over Earth */}
          <div className="lg:col-span-7">
            <CinemaMediaPlate
              src={MEDIA_PHOTOS.starlinkV3.src}
              title={MEDIA_PHOTOS.starlinkV3.title}
              subtitle="2,000 kg 级 · 35m+ 太阳能翼展 · 单星下行突破 1 Tbps"
              tag={MEDIA_PHOTOS.starlinkV3.tag}
              aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[540px]"
              objectPosition={MEDIA_PHOTOS.starlinkV3.objectPosition}
              onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.starlinkV3)}
            />
          </div>

          {/* Right Stacked Plates: Real In-Orbit Deploy + Real Space Laser Terminal */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <CinemaMediaPlate
              src={MEDIA_PHOTOS.starlinkOrbit.src}
              title={MEDIA_PHOTOS.starlinkOrbit.title}
              subtitle="在轨扁平堆叠群轨释放 · 阳光地球弧线实景"
              tag={MEDIA_PHOTOS.starlinkOrbit.tag}
              aspectClass="aspect-[16/10]"
              objectPosition={MEDIA_PHOTOS.starlinkOrbit.objectPosition}
              onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.starlinkOrbit)}
            />
            <CinemaMediaPlate
              src={MEDIA_PHOTOS.starlinkLaser.src}
              title={MEDIA_PHOTOS.starlinkLaser.title}
              subtitle="400+ Gbps 星间光学激光终端 · 真空高速骨干互联"
              tag="OPTICAL MESH // 400 GBPS"
              aspectClass="aspect-[16/10]"
              objectPosition={MEDIA_PHOTOS.starlinkLaser.objectPosition}
              onOpenLightbox={() => openPhotoLightbox(MEDIA_PHOTOS.starlinkLaser)}
            />
          </div>
        </div>
      </RevealSection>

      {/* ================================================================
          BAND 3: STARLINK V1.0 -> V1.5 -> V2 MINI -> V3 BOLD SCALE COMPARISON
         ================================================================ */}
      <RevealSection className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-24">
        <div id="starlink-scale" className="scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 editorial-kicker text-[#C084FC]">
                <Satellite className="h-3.5 w-3.5" />
                GENERATION MATRIX // V1.0 → V1.5 → V2 MINI → V3
              </span>
              <h2 className="display-section text-titanium">四代星链尺度跃迁</h2>
            </div>

            {/* Concentric Generation Pill Selector */}
            <div
              role="tablist"
              aria-label="选择星链世代"
              className="inline-flex flex-wrap rounded-[16px] border border-white/10 bg-[#0D0F15] p-1"
            >
              {STARLINK_GENERATIONS.map((g) => {
                const active = g.id === selectedGenId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGenId(g.id)}
                    className={`relative min-h-[44px] rounded-[12px] px-3.5 font-mono-tech text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] sm:px-4 ${
                      active ? 'text-white' : 'text-[#8A8A98] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="starlinkGenTab"
                        transition={SPRING_CONTROL}
                        className="absolute inset-0 z-0 rounded-[12px] border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    )}
                    <span className="relative z-10">{g.name.replace('Starlink ', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left 7 Cols: Oversized Titanium Throughput Display + 6-Cell Hardware Spec Strip */}
            <BorderGlowCard className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={gen.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: EASE_APPLE }}
                  className="flex h-full flex-col justify-between gap-7"
                >
                  {/* Top Metadata + Colossal Titanium Throughput Number */}
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full border border-[#7DD3FC]/35 bg-[#7DD3FC]/12 px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#7DD3FC]">
                          {gen.badge}
                        </span>
                        <span className="font-mono-tech text-[12px] text-white/45">
                          {gen.year}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[12px] text-[#E4E4E7]">
                        {gen.name}
                      </span>
                    </div>

                    <div className="space-y-2 py-1">
                      <div className="editorial-kicker text-[10px] text-white/45">
                        PER-SATELLITE THROUGHPUT // 单星下行吞吐
                      </div>
                      <div className="text-titanium-accent font-mono-tech text-[clamp(3.1rem,7vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.05em]">
                        {gen.capacityDisplay}
                      </div>
                      <p className="pt-2 text-[15px] font-medium text-[#D4D4DC]">
                        {gen.headline}
                      </p>
                    </div>
                  </div>

                  {/* Crisp 6-Cell Hardware Spec Strip */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      { kicker: 'VEHICLE', k: '发射载具', v: gen.vehicle },
                      { kicker: 'MASS', k: '单星质量', v: gen.massKg },
                      { kicker: 'WINGSPAN', k: '展开翼展', v: gen.wingspan },
                      { kicker: 'PAYLOAD', k: '单发数量', v: gen.perLaunch },
                      { kicker: 'OPTICAL', k: '星间激光', v: gen.laserLinks },
                      { kicker: 'CELLULAR', k: '手机直连', v: gen.directToCell },
                    ].map((cell) => (
                      <div key={cell.kicker} className="obsidian-inset p-3.5 sm:p-4">
                        <div className="editorial-kicker text-[9px] text-white/40">
                          {cell.kicker}
                        </div>
                        <div className="mt-1.5 text-[14px] font-semibold text-white">
                          {cell.v}
                        </div>
                        <div className="mt-0.5 text-[11.5px] text-[#8A8A98]">{cell.k}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </BorderGlowCard>

            {/* Right 5 Cols: Exponential Launch-Capacity Bars (1.2 -> 2.2 -> 60 Tbps) */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <BorderGlowCard
                accentColor="rgba(192, 132, 252, 0.16)"
                className="flex flex-1 flex-col justify-between p-6 sm:p-7"
              >
                <div className="space-y-2">
                  <div className="editorial-kicker text-[10.5px] text-[#C084FC]">
                    EXPONENTIAL CAPACITY // PER LAUNCH
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
                      单发新增带宽
                    </h3>
                    <span className="font-mono-tech text-[13px] font-semibold text-[#7DD3FC]">
                      20× FALCON 9
                    </span>
                  </div>
                </div>

                <div className="my-6 space-y-3">
                  {STARLINK_GENERATIONS.map((item) => {
                    const active = item.id === selectedGenId;
                    const ratio = Math.max(0.03, item.addedPerLaunchTbps / 60);
                    const isV3 = item.id === 'v3';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedGenId(item.id)}
                        className={`block min-h-[60px] w-full rounded-[14px] border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${
                          active
                            ? 'border-[#7DD3FC]/55 bg-[#7DD3FC]/[0.09]'
                            : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono-tech text-[13px] font-semibold text-white">
                            {item.name.replace('Starlink ', '')}
                          </span>
                          <span
                            className={`font-mono-tech text-[14px] font-bold ${
                              isV3 ? 'text-[#7DD3FC]' : 'text-white/75'
                            }`}
                          >
                            {item.addedPerLaunchTbps} Tbps / LAUNCH
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                          <motion.div
                            initial={false}
                            animate={{ scaleX: ratio }}
                            transition={{ duration: 0.55, ease: EASE_APPLE }}
                            className={`h-full w-full origin-left rounded-full ${
                              isV3
                                ? 'bg-gradient-to-r from-[#7DD3FC] to-[#C084FC]'
                                : 'bg-white/45'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Payload Fairing Envelope Telemetry Footer */}
                <div className="grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
                  <div className="obsidian-inset p-3.5">
                    <div className="editorial-kicker text-[9px] text-white/40">FALCON 9</div>
                    <div className="mt-1 font-mono-tech text-[18px] font-semibold text-white/65">
                      Ø 5.2 m
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#8A8A98]">整流罩直径上限</div>
                  </div>
                  <div className="obsidian-inset border-[#7DD3FC]/25 p-3.5">
                    <div className="editorial-kicker text-[9px] text-[#7DD3FC]">STARSHIP PEZ</div>
                    <div className="mt-1 font-mono-tech text-[18px] font-semibold text-white">
                      Ø 9.0 m
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#7DD3FC]">3× 截面积 · &gt;1,000 m³</div>
                  </div>
                </div>
              </BorderGlowCard>
            </div>
          </div>
        </div>
      </RevealSection>

      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </PageTransition>
  );
};
