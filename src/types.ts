export type CompetitionType = 'wro_2026_senior' | 'robot_gathering_athletics';
export type RankingMode = 'best_round' | 'total_score';
export type CompetitionStatus = 'not_started' | 'round_1' | 'break' | 'round_2' | 'finished';
export type RunStatus = 'draft' | 'confirmed';
export type TrowelStatus = 'none' | 'partial' | 'complete';

export interface Profile {
  id: string;
  full_name: string;
  role: 'admin' | 'judge';
}

export interface CompetitionEvent {
  id: string;
  name: string;
  competition_type: CompetitionType;
  competition_date: string;
  practice_start_time: string;
  practice_end_time: string;
  total_rounds: number;
  ranking_mode: RankingMode;
  status: CompetitionStatus;
  created_by?: string;
  created_at?: string;
}

export interface Team {
  id: string;
  name: string;
  school: string;
  team_code: string;
}

export interface Run {
  id: string;
  competition_event_id: string;
  team_id: string;
  round_number: number;
  total_score: number;
  time_ms: number;
  judge_id?: string;
  participant_signature_url?: string;
  status: RunStatus;
  created_at?: string;
}

export interface WroScoreDetails {
  rectangular_trowel_status: TrowelStatus;
  cement_bowl_status: TrowelStatus;
  masonry_trowel_status: TrowelStatus;
  mosaic_correct_count: number;
  mosaic_incorrect_count: number;
  cement_element_count: number;
  barrier_1_ok: boolean;
  barrier_2_ok: boolean;
  barrier_3_ok: boolean;
  barrier_4_ok: boolean;
}

export interface GatheringScoreDetails {
  large_cube_count: number;
  small_cube_count: number;
}