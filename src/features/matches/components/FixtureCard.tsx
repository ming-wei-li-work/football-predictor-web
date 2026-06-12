import { Link } from 'react-router-dom';
import type { Match } from '../../../shared/types';
import { ProbabilityBar } from '../../../shared/components/ProbabilityBar';
import { TeamBadge } from '../../../shared/components/TeamBadge';
import { formatKickoff, statusLabel } from '../../../shared/format';

interface FixtureCardProps {
  match: Match;
}

export function FixtureCard({ match }: FixtureCardProps) {
  const isFinished = match.status === 'FINISHED';
  return (
    <Link
      to={`/match/${match.id}`}
      className="block rounded-xl border border-slate-700 bg-slate-800/40 p-4 transition hover:border-emerald-500/60 hover:bg-slate-800/70 focus:outline-none focus:ring-2 focus:ring-emerald-500"
    >
      <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
        <span>{formatKickoff(match.utc_date)}</span>
        <span className="rounded-full bg-slate-700/70 px-2 py-0.5">{statusLabel(match.status)}</span>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
        <TeamBadge team={match.home_team} />
        <div className="text-center text-sm font-semibold text-slate-300">
          {isFinished && match.home_goals !== null ? (
            <span className="rounded-md bg-slate-900 px-2 py-1">
              {match.home_goals} - {match.away_goals}
            </span>
          ) : (
            <span className="text-slate-500">vs</span>
          )}
        </div>
        <TeamBadge team={match.away_team} align="right" />
      </div>

      <div className="mt-4">
        {match.prediction ? (
          <ProbabilityBar prediction={match.prediction} />
        ) : (
          <p className="text-center text-xs text-slate-500">尚無預測資料</p>
        )}
      </div>
    </Link>
  );
}
