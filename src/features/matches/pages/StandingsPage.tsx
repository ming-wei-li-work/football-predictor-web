import { Spinner, StatusMessage } from '../../../shared/components/StatusMessage';
import { TeamBadge } from '../../../shared/components/TeamBadge';
import { useStandings } from '../hooks/useMatches';

export function StandingsPage() {
  const { data, error, isLoading, reload } = useStandings();

  return (
    <section>
      <h1 className="mb-4 text-lg font-semibold text-slate-100">積分榜</h1>

      {isLoading && <Spinner />}
      {!isLoading && error && <StatusMessage title="無法載入積分榜" detail={error} onRetry={reload} />}

      {!isLoading && !error && data && data.length === 0 && (
        <StatusMessage title="尚無積分資料" detail="可能尚未抓取資料。" onRetry={reload} />
      )}

      {!isLoading && !error && data && data.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-slate-700">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-slate-800/60 text-left text-slate-400">
              <tr>
                <th className="px-3 py-2">#</th>
                <th className="px-3 py-2">球隊</th>
                <th className="px-3 py-2 text-center">場</th>
                <th className="px-3 py-2 text-center">勝</th>
                <th className="px-3 py-2 text-center">和</th>
                <th className="px-3 py-2 text-center">負</th>
                <th className="px-3 py-2 text-center">分</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.team.id} className="border-t border-slate-800">
                  <td className="px-3 py-2 text-slate-400">{row.position}</td>
                  <td className="px-3 py-2">
                    <TeamBadge team={row.team} />
                  </td>
                  <td className="px-3 py-2 text-center text-slate-300">{row.played}</td>
                  <td className="px-3 py-2 text-center text-slate-300">{row.won}</td>
                  <td className="px-3 py-2 text-center text-slate-300">{row.draw}</td>
                  <td className="px-3 py-2 text-center text-slate-300">{row.lost}</td>
                  <td className="px-3 py-2 text-center font-semibold text-slate-100">{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
