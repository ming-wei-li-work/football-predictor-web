import type { Prediction } from '../types';

interface ProbabilityBarProps {
  prediction: Prediction;
  showLabels?: boolean;
}

function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

/** Stacked 1X2 probability bar: home win / draw / away win. */
export function ProbabilityBar({ prediction, showLabels = true }: ProbabilityBarProps) {
  const { home_win, draw, away_win } = prediction;
  const segments = [
    { key: 'home', label: '主勝', value: home_win, className: 'bg-emerald-500' },
    { key: 'draw', label: '和', value: draw, className: 'bg-slate-400' },
    { key: 'away', label: '客勝', value: away_win, className: 'bg-sky-500' },
  ];

  return (
    <div className="w-full">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-700">
        {segments.map((s) => (
          <div
            key={s.key}
            className={s.className}
            style={{ width: pct(s.value) }}
            title={`${s.label} ${pct(s.value)}`}
          />
        ))}
      </div>
      {showLabels && (
        <div className="mt-2 flex justify-between text-xs sm:text-sm">
          {segments.map((s) => (
            <span key={s.key} className="flex flex-col items-center gap-0.5">
              <span className="text-slate-400">{s.label}</span>
              <span className="font-semibold text-slate-100">{pct(s.value)}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
