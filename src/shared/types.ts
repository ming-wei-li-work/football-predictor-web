export interface Team {
  id: number;
  name: string;
  short_name: string | null;
  crest: string | null;
}

export interface Prediction {
  home_win: number;
  draw: number;
  away_win: number;
  exp_home: number;
  exp_away: number;
  top_score: string | null;
  computed_at: string | null;
}

export interface Match {
  id: number;
  competition: string;
  season: number | null;
  matchday: number | null;
  utc_date: string | null;
  status: string | null;
  home_team: Team;
  away_team: Team;
  home_goals: number | null;
  away_goals: number | null;
  prediction: Prediction | null;
}

export interface StandingRow {
  position: number | null;
  team: Team;
  played: number | null;
  won: number | null;
  draw: number | null;
  lost: number | null;
  points: number | null;
  goals_for: number | null;
  goals_against: number | null;
}

export interface League {
  code: string;
  name: string;
}

export type FixtureStatus = 'upcoming' | 'finished' | 'all';
