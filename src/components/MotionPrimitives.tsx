import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Maximize2, Pause, Play, X } from 'lucide-react';

export const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];
export const EASE_REVEAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SPRING_CONTROL = { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 };
export const SPRING_SPATIAL = { type: 'spring' as const, stiffness: 300, damping: 28 };

/**
 * Single atmospheric light source per viewport (Obsidian Stage discipline).
 */
export const Spotlight: React.FC<{
  className?: string;
  accent?: 'cyan' | 'violet' | 'indigo';
}> = ({ className = '', accent = 'cyan' }) => {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(26);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const colorMap = {
    cyan: 'rgba(125, 211, 252, 0.14)',
    violet: 'rgba(192, 132, 252, 0.14)',
    indigo: 'rgba(99, 102, 241, 0.16)',
  };

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      const xPct = (e.clientX / window.innerWidth) * 100;
      const yPct = Math.min(62, (e.clientY / window.innerHeight) * 65);
      mouseX.set(xPct);
      mouseY.set(yPct);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY, prefersReduced]);

  const bg = useMotionTemplate`radial-gradient(680px circle at ${smoothX}% ${smoothY}%, ${colorMap[accent]}, transparent 68%)`;

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
      style={{
        background: prefersReduced
          ? `radial-gradient(640px circle at 50% 24%, ${colorMap[accent]}, transparent 68%)`
          : bg,
      }}
    />
  );
};

/**
 * BlurText / SplitText entrance for Hero & editorial display headlines.
 * CRITICAL CHROMIUM FIX: Always applies .text-titanium / .text-titanium-accent
 * to EACH inner <motion.span> (never only on the parent heading) so background-clip:text
 * renders reliably across every Chromium compositing layer.
 */
export const BlurText: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  titanium?: boolean;
  inView?: boolean;
}> = ({ text, className = '', delay = 0, as = 'h1', titanium = true, inView = false }) => {
  const prefersReduced = useReducedMotion();
  const isWordSplit = text.includes(' ');
  const segments = isWordSplit ? text.split(' ') : Array.from(text);
  const Tag = motion[as];

  const containerClass = className.replace(/\btext-titanium(?:-accent)?\b/g, '').trim();
  const spanGradientClass = className.includes('text-titanium-accent')
    ? 'text-titanium-accent'
    : titanium || className.includes('text-titanium')
      ? 'text-titanium'
      : '';

  const motionProps = inView
    ? { initial: 'hidden', whileInView: 'visible', viewport: { once: true, margin: '-40px' } }
    : { initial: 'hidden', animate: 'visible' };

  return (
    <Tag
      className={containerClass}
      {...motionProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : isWordSplit ? 0.055 : 0.024,
            delayChildren: delay,
          },
        },
      }}
    >
      {segments.map((seg, i) => (
        <motion.span
          key={`${seg}-${i}`}
          className={`inline-block will-change-transform ${spanGradientClass}`}
          variants={{
            hidden: prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 20, filter: 'blur(8px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.45, ease: EASE_REVEAL },
            },
          }}
        >
          {seg}
          {isWordSplit && i < segments.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
};

/**
 * Aceternity Moving Border — Reserved strictly for the SINGLE primary CTA per hero viewport.
 */
export const MovingBorderButton: React.FC<{
  to?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}> = ({ to, onClick, children, className = '' }) => {
  const inner = (
    <span className="group relative inline-flex min-h-[48px] items-center justify-center overflow-hidden rounded-[16px] p-[1.5px] transition-transform duration-200 hover:scale-[1.015] active:scale-[0.985]">
      <span
        aria-hidden="true"
        className="moving-border-beam pointer-events-none absolute left-1/2 top-1/2 h-[220%] w-[220%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_230deg,#7DD3FC_285deg,#C084FC_335deg,transparent_360deg)] opacity-90"
      />
      <span className="relative z-10 inline-flex min-h-[45px] w-full items-center justify-center gap-2.5 rounded-[14.5px] bg-[#0B0D14]/95 px-6 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md transition-colors group-hover:bg-[#111420]">
        {children}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`inline-block rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${className}`}
      >
        {inner}
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-block rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] ${className}`}
    >
      {inner}
    </button>
  );
};

/**
 * Edge-reactive Obsidian Bento Card (React Bits Border Glow + Obsidian Stage hairline).
 */
export const BorderGlowCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  onClick?: () => void;
}> = ({ children, className = '', accentColor = 'rgba(125, 211, 252, 0.16)', onClick }) => {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-200);
    mouseY.set(-200);
  };

  const glowBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${accentColor}, transparent 65%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`obsidian-card group overflow-hidden ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glowBg }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/**
 * Aceternity 3D Card Effect — Reserved for at most ONE flagship visual showcase per page.
 */
export const TiltShowcaseCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const smoothRx = useSpring(rx, { stiffness: 220, damping: 24 });
  const smoothRy = useSpring(ry, { stiffness: 220, damping: 24 });
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.11), transparent 60%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rx.set((0.5 - py) * 7);
    ry.set((px - 0.5) * 9);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="[perspective:1100px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { rotateX: smoothRx, rotateY: smoothRy, transformStyle: 'preserve-3d' }
        }
        className={`obsidian-card relative overflow-hidden ${className}`}
      >
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 hover:opacity-100"
            style={{ background: sheenBg }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
};

/**
 * CountUpMetric — Smooth tabular numeric roll on viewport entry.
 */
export const CountUpMetric: React.FC<{
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}> = ({ value, decimals = 0, prefix = '', suffix = '', className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const duration = 950;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, prefersReduced]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US');

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/**
 * Scroll-linked viewport reveal container (GPU transform + opacity only).
 */
export const RevealSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();
  return (
    <motion.section
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: EASE_APPLE }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

/**
 * BOLD CINEMATIC CURTAIN / APERTURE ROUTE TRANSITION:
 * Full-viewport obsidian shutter veil displays oversized monospace chapter typography
 * + a razor cyan-violet laser bottom edge, then sweeps upward via GPU translateY(-100%)
 * in 0.55s revealing the page underneath with subtle 1.015 → 1 scale.
 * Snappy 0.18s exit; fully honors prefers-reduced-motion.
 */
export const PageTransition: React.FC<{
  children: React.ReactNode;
  chapterCode: string;
  chapterLabel: string;
}> = ({ children, chapterCode, chapterLabel }) => {
  const prefersReduced = useReducedMotion();
  const [curtainDone, setCurtainDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <>
      {!prefersReduced && !curtainDone && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          animate={{ y: '-100%' }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_APPLE }}
          onAnimationComplete={() => setCurtainDone(true)}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050508] will-change-transform"
        >
          <div className="cinema-grain absolute inset-0" />
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.34, delay: 0.06, ease: EASE_APPLE }}
            className="relative z-10 flex flex-col items-center gap-3 px-6 text-center"
          >
            <span className="editorial-kicker text-[#7DD3FC]">STARSHIP ATLAS // SECTOR</span>
            <div className="font-mono-tech flex flex-wrap items-baseline justify-center gap-3 text-[clamp(2rem,6vw,4.5rem)] font-semibold tracking-[-0.04em] text-white">
              <span className="text-[#7DD3FC]">{chapterCode}</span>
              <span className="text-white/25">//</span>
              <span>{chapterLabel}</span>
            </div>
          </motion.div>
          {/* Razor cyan-violet laser bottom aperture edge */}
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#7DD3FC] to-[#C084FC] shadow-[0_0_28px_rgba(125,211,252,0.85)]" />
        </motion.div>
      )}

      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0.15, scale: 1.015 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: { duration: prefersReduced ? 0.16 : 0.55, ease: EASE_APPLE },
        }}
        exit={
          prefersReduced
            ? { opacity: 0, transition: { duration: 0.14 } }
            : {
                opacity: 0,
                scale: 0.992,
                transition: { duration: 0.18, ease: EASE_APPLE },
              }
        }
        className="relative"
      >
        <span className="sr-only">
          {chapterCode} // {chapterLabel}
        </span>
        {children}
      </motion.div>
    </>
  );
};

export interface CinemaVideoStageProps {
  videoSrc?: string;
  posterSrc: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  overlayClassName?: string;
  showControls?: boolean;
}

/**
 * Full-bleed Cinema Video Stage:
 * Auto-plays muted looping SpaceX video with smooth fade-in over poster on canPlay;
 * gracefully falls back to GPU Ken Burns slow drift on poster if video unavailable or fails.
 */
export const CinemaVideoStage: React.FC<CinemaVideoStageProps> = ({
  videoSrc,
  posterSrc,
  alt = '',
  className = '',
  imgClassName = '',
  overlayClassName = 'bg-gradient-to-b from-[#050508]/55 via-[#050508]/25 to-[#050508]',
  showControls = false,
}) => {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [paused, setPaused] = useState(Boolean(prefersReduced));

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [videoSrc]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !videoSrc || videoFailed) return;
    if (prefersReduced) {
      v.pause();
      setPaused(true);
    } else if (!paused) {
      v.play().catch(() => {
        // Browser autoplay policy blocked; remain seamlessly on poster + allow user toggle
        setPaused(true);
      });
    }
  }, [videoSrc, videoFailed, prefersReduced, paused]);

  const togglePlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPaused(false))
        .catch(() => setVideoFailed(true));
    } else {
      v.pause();
      setPaused(true);
    }
  };

  const hasActiveVideo = Boolean(videoSrc) && !videoFailed;
  const hasPositionClass = /\b(?:!?(?:absolute|fixed|sticky|static))\b/.test(className);

  return (
    <div className={`${hasPositionClass ? '' : 'relative'} overflow-hidden bg-[#050508] ${className}`}>
      {/* Poster Image Layer (Ken Burns GPU drift when static or while loading) */}
      <img
        src={posterSrc}
        alt={alt}
        className={`h-full w-full object-cover ${
          !hasActiveVideo || !videoReady || paused ? 'ken-burns-slow' : ''
        } ${imgClassName}`}
      />

      {/* Video Layer (Smooth GPU opacity reveal onCanPlay) */}
      {hasActiveVideo && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          autoPlay={!prefersReduced}
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
            videoReady ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {/* Editorial Scrim Overlay */}
      {overlayClassName && (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
      )}

      {/* Subtle Cinema Film Grain */}
      <div aria-hidden="true" className="cinema-grain absolute inset-0" />

      {/* Optional Minimal Bottom-Right Playback Toggle (>= 44x44px hit target) */}
      {showControls && hasActiveVideo && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={paused ? '播放背景视频' : '暂停背景视频'}
          className="hud-glass absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-all duration-200 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
        >
          {paused ? <Play className="ml-0.5 h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
};

export interface CinemaMediaPlateProps {
  src: string;
  videoSrc?: string;
  title: string;
  subtitle?: string;
  tag?: string;
  aspectClass?: string;
  objectPosition?: string;
  onOpenLightbox?: () => void;
  className?: string;
}

/**
 * Full-bleed / edge-to-edge editorial photograph or video plate
 * with aerospace crosshair corner ticks, GPU hover zoom, and minimal bottom caption.
 */
export const CinemaMediaPlate: React.FC<CinemaMediaPlateProps> = ({
  src,
  videoSrc,
  title,
  subtitle,
  tag,
  aspectClass = 'aspect-[16/10]',
  objectPosition = 'center center',
  onOpenLightbox,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const interactive = Boolean(onOpenLightbox);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onOpenLightbox) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox();
    }
  };

  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onOpenLightbox}
      onKeyDown={handleKeyDown}
      aria-label={interactive ? `全屏查看：${title}` : undefined}
      className={`cinema-crosshair group relative overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#080A10] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] ${aspectClass} ${
        interactive
          ? 'cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]'
          : ''
      } ${className}`}
    >
      <img
        src={src}
        alt={title}
        loading="lazy"
        style={{ objectPosition }}
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.045]"
      />

      {videoSrc && !videoFailed && (
        <video
          src={videoSrc}
          poster={src}
          muted
          autoPlay={!prefersReduced}
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          style={{ objectPosition }}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.045] ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Editorial Obsidian Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050508]/92 via-[#050508]/25 to-[#050508]/20 transition-opacity duration-300 group-hover:from-[#050508]/85"
      />
      <div aria-hidden="true" className="cinema-grain absolute inset-0" />

      {/* Top HUD Metadata Bar */}
      <div className="pointer-events-none absolute inset-x-5 top-5 z-20 flex items-center justify-between gap-2">
        {tag ? (
          <span className="hud-glass editorial-kicker rounded-full px-3 py-1 text-[10px] text-[#E4E4E7]">
            {tag}
          </span>
        ) : (
          <span />
        )}
        {interactive && (
          <span className="hud-glass flex h-9 w-9 items-center justify-center rounded-full text-white/75 opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:border-[#7DD3FC]/45 group-hover:text-[#7DD3FC] group-hover:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        )}
      </div>

      {/* Minimal Bottom Editorial Caption */}
      <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex flex-col gap-1">
        <h3 className="text-[18px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[21px]">
          {title}
        </h3>
        {subtitle && (
          <p className="line-clamp-1 text-[13.5px] text-[#C4C4CE]">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export interface MediaLightboxItem {
  src: string;
  videoSrc?: string;
  title: string;
  tag?: string;
  credit?: string;
}

export interface MediaLightboxProps {
  item: MediaLightboxItem | null;
  onClose: () => void;
}

/**
 * Fullscreen Cinema Lightbox Modal with ESC close, video/photo playback,
 * and AnimatePresence spring transition.
 */
export const MediaLightbox: React.FC<MediaLightboxProps> = ({ item, onClose }) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const modal = (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.22, ease: EASE_APPLE } }}
          exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_APPLE } }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030306]/92 p-4 backdrop-blur-2xl sm:p-8"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: prefersReduced ? { duration: 0.16 } : SPRING_SPATIAL,
            }}
            exit={
              prefersReduced
                ? { opacity: 0, transition: { duration: 0.14 } }
                : { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.16, ease: EASE_APPLE } }
            }
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-[1280px] flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#080A10] shadow-[0_32px_96px_rgba(0,0,0,0.9)]"
          >
            {/* Header Strip */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                {item.tag && (
                  <span className="editorial-kicker shrink-0 rounded-full border border-[#7DD3FC]/30 bg-[#7DD3FC]/10 px-2.5 py-0.5 text-[10px] text-[#7DD3FC]">
                    {item.tag}
                  </span>
                )}
                <h3 className="truncate text-[15px] font-semibold tracking-[-0.015em] text-white sm:text-[17px]">
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭全屏预览"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Media Viewport */}
            <div className="cinema-crosshair relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-black">
              {item.videoSrc ? (
                <video
                  src={item.videoSrc}
                  poster={item.src}
                  controls
                  autoPlay={!prefersReduced}
                  loop
                  playsInline
                  className="max-h-[74dvh] w-full object-contain"
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  className="max-h-[74dvh] w-full object-contain"
                />
              )}
            </div>

            {/* Footer Credit Strip */}
            {item.credit && (
              <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3 text-[12px] text-[#8A8A98] sm:px-6">
                <span className="font-mono-tech tracking-[0.06em]">{item.credit}</span>
                <span className="font-mono-tech hidden tracking-[0.14em] text-white/35 sm:inline">
                  ESC TO CLOSE
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modal, document.body);
};
