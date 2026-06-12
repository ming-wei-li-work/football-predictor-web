export function formatKickoff(utcDate: string | null): string {
  if (!utcDate) return '時間未定';
  const date = new Date(utcDate);
  if (Number.isNaN(date.getTime())) return '時間未定';
  return new Intl.DateTimeFormat('zh-TW', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
  }).format(date);
}

const STATUS_LABELS: Record<string, string> = {
  SCHEDULED: '未開賽',
  TIMED: '未開賽',
  IN_PLAY: '進行中',
  PAUSED: '中場',
  FINISHED: '已結束',
  POSTPONED: '延期',
  SUSPENDED: '暫停',
  CANCELLED: '取消',
};

export function statusLabel(status: string | null): string {
  if (!status) return '';
  return STATUS_LABELS[status] ?? status;
}
