import type { Team } from '../types';

interface TeamBadgeProps {
  team: Team;
  align?: 'left' | 'right';
}

export function TeamBadge({ team, align = 'left' }: TeamBadgeProps) {
  const name = team.short_name || team.name;
  return (
    <div
      className={`flex min-w-0 items-center gap-2 ${align === 'right' ? 'flex-row-reverse text-right' : ''}`}
    >
      {team.crest ? (
        <img
          src={team.crest}
          alt=""
          loading="lazy"
          className="h-7 w-7 shrink-0 object-contain"
        />
      ) : (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs">
          {name.slice(0, 2)}
        </span>
      )}
      <span className="truncate text-sm font-medium text-slate-100 sm:text-base">{name}</span>
    </div>
  );
}
