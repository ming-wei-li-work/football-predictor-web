import { useState } from 'react';
import type { FixtureStatus } from '../../../shared/types';
import { Spinner, StatusMessage } from '../../../shared/components/StatusMessage';
import { useFixtures } from '../hooks/useMatches';
import { FixtureCard } from '../components/FixtureCard';

const TABS: { value: FixtureStatus; label: string }[] = [
  { value: 'upcoming', label: '即將開賽' },
  { value: 'finished', label: '已結束' },
];

export function FixturesPage() {
  const [status, setStatus] = useState<FixtureStatus>('upcoming');
  const { data, error, isLoading, reload } = useFixtures(status);

  return (
    <section>
      <div className="mb-4 inline-flex rounded-lg border border-slate-700 bg-slate-800/40 p-1">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setStatus(tab.value)}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition ${
              status === tab.value
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading && <Spinner />}

      {!isLoading && error && (
        <StatusMessage title="無法載入賽程" detail={error} onRetry={reload} />
      )}

      {!isLoading && !error && data && data.length === 0 && (
        <StatusMessage
          title="目前沒有賽事"
          detail="可能尚未抓取資料，請稍後再試或於後端觸發更新。"
          onRetry={reload}
        />
      )}

      {!isLoading && !error && data && data.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((match) => (
            <FixtureCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </section>
  );
}
