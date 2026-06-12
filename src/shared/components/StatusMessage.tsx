interface StatusMessageProps {
  title: string;
  detail?: string;
  onRetry?: () => void;
}

export function Spinner({ label = '載入中…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-slate-400" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-emerald-400" />
      <span>{label}</span>
    </div>
  );
}

export function StatusMessage({ title, detail, onRetry }: StatusMessageProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/40 p-8 text-center">
      <p className="text-base font-semibold text-slate-100">{title}</p>
      {detail && <p className="text-sm text-slate-400">{detail}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 rounded-lg bg-emerald-500/90 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
        >
          重新嘗試
        </button>
      )}
    </div>
  );
}
