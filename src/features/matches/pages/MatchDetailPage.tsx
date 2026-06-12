import { Link, useParams } from 'react-router-dom';
import { Spinner, StatusMessage } from '../../../shared/components/StatusMessage';
import { ProbabilityBar } from '../../../shared/components/ProbabilityBar';
import { TeamBadge } from '../../../shared/components/TeamBadge';
import { formatKickoff, statusLabel } from '../../../shared/format';
import { useMatch } from '../hooks/useMatches';

function Outcome({ label, value, highlight }: { label: string; value: number; highlight: boolean }) {
  return (
    <div
      className={`flex flex-col items-center gap-1 rounded-xl border p-4 ${
        highlight ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-700 bg-slate-800/40'
      }`}
    >
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-2xl font-bold text-slate-100">{Math.round(value * 100)}%</span>
    </div>
  );
}

export function MatchDetailPage() {
  const { matchId } = useParams();
  const id = Number(matchId);
  const { data: match, error, isLoading, reload } = useMatch(id);

  return (
    <section className="mx-auto max-w-2xl">
      <Link to="/" className="mb-4 inline-block text-sm text-emerald-400 hover:underline">
        ← 返回賽程
      </Link>

      {isLoading && <Spinner />}
      {!isLoading && error && <StatusMessage title="無法載入比賽" detail={error} onRetry={reload} />}

      {!isLoading && !error && match && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-700 bg-slate-800/40 p-5">
            <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
              <span>{formatKickoff(match.utc_date)}</span>
              <span className="rounded-full bg-slate-700/70 px-2 py-0.5">
                {statusLabel(match.status)}
              </span>
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <TeamBadge team={match.home_team} />
              <div className="text-center text-lg font-bold text-slate-200">
                {match.status === 'FINISHED' && match.home_goals !== null
                  ? `${match.home_goals} - ${match.away_goals}`
                  : 'vs'}
              </div>
              <TeamBadge team={match.away_team} align="right" />
            </div>
          </div>

          {match.prediction ? (
            <div className="space-y-5">
              <h2 className="text-lg font-semibold text-slate-100">勝平負預測</h2>
              <div className="grid grid-cols-3 gap-3">
                <Outcome
                  label="主勝"
                  value={match.prediction.home_win}
                  highlight={
                    match.prediction.home_win >= match.prediction.draw &&
                    match.prediction.home_win >= match.prediction.away_win
                  }
                />
                <Outcome
                  label="和局"
                  value={match.prediction.draw}
                  highlight={
                    match.prediction.draw > match.prediction.home_win &&
                    match.prediction.draw >= match.prediction.away_win
                  }
                />
                <Outcome
                  label="客勝"
                  value={match.prediction.away_win}
                  highlight={
                    match.prediction.away_win > match.prediction.home_win &&
                    match.prediction.away_win > match.prediction.draw
                  }
                />
              </div>

              <ProbabilityBar prediction={match.prediction} showLabels={false} />

              <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-lg bg-slate-800/40 p-3">
                  <dt className="text-slate-400">預期進球（主）</dt>
                  <dd className="text-lg font-semibold text-slate-100">
                    {match.prediction.exp_home.toFixed(2)}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-800/40 p-3">
                  <dt className="text-slate-400">預期進球（客）</dt>
                  <dd className="text-lg font-semibold text-slate-100">
                    {match.prediction.exp_away.toFixed(2)}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-800/40 p-3">
                  <dt className="text-slate-400">最可能比分</dt>
                  <dd className="text-lg font-semibold text-slate-100">
                    {match.prediction.top_score ?? '—'}
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-slate-500">
                預測由 Poisson 模型根據歷史賽果推估，僅供參考。
              </p>
            </div>
          ) : (
            <StatusMessage title="尚無預測資料" detail="此比賽目前沒有可用的預測。" />
          )}
        </div>
      )}
    </section>
  );
}
