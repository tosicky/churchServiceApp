import { formatRemaining } from '../lib/time';

interface ServiceStartCountdownProps {
  remaining: number;
  // Stage page has no light/dark toggle and sits on a fixed dark seasonal background, so its
  // text can't follow the theme tokens (text-content etc.) the way the Audience page's can -
  // those would resolve to dark text in light theme and go unreadable. See StagePage.tsx.
  forceLight?: boolean;
}

export function ServiceStartCountdown({ remaining, forceLight = false }: ServiceStartCountdownProps) {
  const titleColor = forceLight ? 'text-white' : 'text-accent dark:text-white';
  const clockColor = forceLight ? 'text-white' : 'text-content';
  const subColor = forceLight ? 'text-amber-400' : 'text-warning';

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-full px-4 text-center gap-4 sm:gap-8">
      <div
        className={`font-bold break-words max-w-full ${titleColor}`}
        style={{ fontSize: 'clamp(1.5rem, min(6vw, 7vh), 8rem)' }}
      >
        Service Starts In
      </div>
      <div
        className={`font-mono font-bold leading-none whitespace-nowrap tabular-nums ${clockColor}`}
        style={{ fontSize: `clamp(2.5rem, min(${(170 / formatRemaining(remaining).length).toFixed(1)}vw, 38vh), 18.75rem)` }}
      >
        {formatRemaining(remaining)}
      </div>
      <div
        className={`font-extrabold break-words max-w-full ${subColor}`}
        style={{ fontSize: 'clamp(1.5rem, min(5vw, 6vh), 5rem)' }}
      >
        Be Ready And Be Blessed
      </div>
    </div>
  );
}
