import { apiGet } from '../../../lib/apiClient';
import type { FixtureStatus, League, Match, StandingRow } from '../../../shared/types';

export function fetchFixtures(
  status: FixtureStatus,
  signal: AbortSignal,
  limit = 100,
): Promise<Match[]> {
  return apiGet<Match[]>(`/api/fixtures?status=${status}&limit=${limit}`, signal);
}

export function fetchMatch(matchId: number, signal: AbortSignal): Promise<Match> {
  return apiGet<Match>(`/api/predict/${matchId}`, signal);
}

export function fetchStandings(signal: AbortSignal): Promise<StandingRow[]> {
  return apiGet<StandingRow[]>('/api/standings', signal);
}

export function fetchLeagues(signal: AbortSignal): Promise<League[]> {
  return apiGet<League[]>('/api/leagues', signal);
}
