import type { CSSProperties, ReactNode } from 'react';

export type DisplayBackgroundId = 'default' | 'christmas' | 'new_year';

interface DisplayBackground {
  label: string;
  // Always an explicit light text color, independent of the app's light/dark theme toggle -
  // same reasoning as the TimerStage box (see TimerStage.tsx): these are fixed dark
  // backgrounds, so the text color can never flip with the toggle without going unreadable.
  className: string;
  style: CSSProperties;
  // Low-opacity corner flourishes only - never behind the timer itself, so legibility at
  // distance (see TimerReadout) is never at risk.
  decoration?: ReactNode;
}

const cornerDecoration = (emoji: string) => (
  <>
    <div aria-hidden="true" className="absolute top-6 left-6 text-6xl sm:text-8xl opacity-20 select-none pointer-events-none">
      {emoji}
    </div>
    <div aria-hidden="true" className="absolute bottom-6 right-6 text-6xl sm:text-8xl opacity-20 select-none pointer-events-none">
      {emoji}
    </div>
  </>
);

export const DISPLAY_BACKGROUNDS: Record<DisplayBackgroundId, DisplayBackground> = {
  default: {
    label: 'Default',
    className: 'text-zinc-100',
    style: { background: 'radial-gradient(circle at 50% 40%, #27272a 0%, #000000 75%)' },
  },
  christmas: {
    label: 'Christmas',
    className: 'text-zinc-100',
    style: {
      background:
        'radial-gradient(circle at 50% 35%, #0f3d24 0%, #052e1a 45%, #0a0f0a 100%)',
    },
    decoration: cornerDecoration('❄️'),
  },
  new_year: {
    label: 'New Year / Crossover',
    className: 'text-zinc-100',
    style: {
      background:
        'radial-gradient(circle at 50% 35%, #241b4e 0%, #150f33 45%, #05030f 100%)',
    },
    decoration: cornerDecoration('🎆'),
  },
};

export function getDisplayBackground(id: string | null | undefined): DisplayBackground {
  return DISPLAY_BACKGROUNDS[id as DisplayBackgroundId] ?? DISPLAY_BACKGROUNDS.default;
}
