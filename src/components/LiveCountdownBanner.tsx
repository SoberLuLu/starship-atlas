import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DEFAULT_NEXT_LAUNCH, NextLaunchInfo } from '../data/starshipData';

function computeRemaining(targetIso: string) {
  const diffMs = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds };
}

/**
 * Razor-sharp SpaceX mission-control horizontal telemetry countdown bar.
 * Live syncs with Launch Library 2 API with graceful fallback to Flight 17 · LC-39A.
 */
export const LiveCountdownBanner: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className = '',
}) => {
  const [launch, setLaunch] = useState<NextLaunchInfo>(DEFAULT_NEXT_LAUNCH);
  const [remaining, setRemaining] = useState(() => computeRemaining(DEFAULT_NEXT_LAUNCH.netIso));

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchLiveLaunch() {
      try {
        const res = await fetch(
          'https://ll.thespacedevs.com/2.2.0/launch/upcoming/?search=Starship&limit=3',
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const json = await res.json();
        const first = json?.results?.[0];
        if (!active || !first?.net) return;
        setLaunch({
          missionCode: DEFAULT_NEXT_LAUNCH.missionCode,
          missionName: first.name || DEFAULT_NEXT_LAUNCH.missionName,
          vehicle: first.rocket?.configuration?.full_name || DEFAULT_NEXT_LAUNCH.vehicle,
          pad: first.pad?.name || DEFAULT_NEXT_LAUNCH.pad,
          location: first.pad?.location?.name || DEFAULT_NEXT_LAUNCH.location,
          netIso: first.net,
          status: first.status?.abbrev || first.status?.name || DEFAULT_NEXT_LAUNCH.status,
          note: DEFAULT_NEXT_LAUNCH.note,
          source: 'live-api',
        });
      } catch {
        // Stay seamlessly on verified Flight 17 · LC-39A manifest
      }
    }

    fetchLiveLaunch();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    setRemaining(computeRemaining(launch.netIso));
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining(launch.netIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [launch.netIso]);

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const netDateStr = new Date(launch.netIso).toISOString().slice(0, 10);

  const slots = [
    { val: pad2(remaining.days), unit: 'DD' },
    { val: pad2(remaining.hours), unit: 'HH' },
    { val: pad2(remaining.minutes), unit: 'MM' },
    { val: pad2(remaining.seconds), unit: 'SS' },
  ];

  return (
    <div
      className={`hud-glass relative overflow-hidden rounded-[18px] px-5 py-4 sm:px-6 sm:py-5 ${className}`}
    >
      {/* Subtle Top Cyan Telemetry Laser */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#7DD3FC]/55 to-transparent"
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Mission Callsign & Pad Telemetry */}
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7DD3FC] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7DD3FC]" />
            </span>
            <span className="editorial-kicker text-[#7DD3FC]">
              NEXT LAUNCH · {launch.missionCode} · {launch.pad}
            </span>
            <span className="font-mono-tech rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[10px] tracking-[0.14em] text-white/75">
              {launch.source === 'live-api' ? 'LL2 LIVE' : launch.status}
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="truncate text-[16px] font-semibold tracking-[-0.02em] text-white sm:text-[18px]">
              {launch.missionName}
            </span>
            <span className="font-mono-tech text-[12px] tracking-[0.08em] text-[#8A8A98]">
              NET {netDateStr} UTC
            </span>
          </div>
        </div>

        {/* Right: SpaceX Webcast Tabular T-Minus Readout + Link */}
        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6 lg:justify-end">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <span className="font-mono-tech mr-1 text-[12px] font-medium tracking-[0.14em] text-white/40">
              T-
            </span>
            {slots.map((slot, i) => (
              <React.Fragment key={slot.unit}>
                <div className="flex flex-col items-center">
                  <span className="font-mono-tech text-[24px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[32px]">
                    {slot.val}
                  </span>
                  <span className="font-mono-tech mt-1 text-[9.5px] tracking-[0.2em] text-white/40">
                    {slot.unit}
                  </span>
                </div>
                {i < slots.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="font-mono-tech -mt-3 text-[20px] font-light text-white/25 sm:text-[26px]"
                  >
                    :
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {!compact && (
            <Link
              to="/missions"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[12px] border border-white/12 bg-white/[0.05] px-4 text-[13px] font-medium text-white transition-colors hover:border-[#7DD3FC]/50 hover:bg-[#7DD3FC]/12 hover:text-[#7DD3FC]"
            >
              <span>遥测档案</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
