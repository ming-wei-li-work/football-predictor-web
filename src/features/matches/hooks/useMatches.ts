import { useAsync } from '../../../shared/hooks/useAsync';
import type { FixtureStatus } from '../../../shared/types';
import { fetchFixtures, fetchMatch, fetchStandings } from '../services/matchesService';

export function useFixtures(status: FixtureStatus) {
  return useAsync((signal) => fetchFixtures(status, signal), [status]);
}

export function useMatch(matchId: number) {
  return useAsync((signal) => fetchMatch(matchId, signal), [matchId]);
}

export function useStandings() {
  return useAsync((signal) => fetchStandings(signal), []);
}
