import { WroScoreDetails, GatheringScoreDetails } from './types';

export function calculateWroScore(details: WroScoreDetails): number {
  let score = 0;
  const trowelPoints = (status: 'none' | 'partial' | 'complete') => {
    if (status === 'complete') return 15;
    if (status === 'partial') return 5;
    return 0;
  };
  score += trowelPoints(details.rectangular_trowel_status);
  score += trowelPoints(details.cement_bowl_status);
  score += trowelPoints(details.masonry_trowel_status);

  score += details.mosaic_correct_count * 10;
  score += details.mosaic_incorrect_count * 5;
  score += details.cement_element_count * 1;

  if (details.barrier_1_ok) score += 7;
  if (details.barrier_2_ok) score += 7;
  if (details.barrier_3_ok) score += 7;
  if (details.barrier_4_ok) score += 7;

  return score;
}

export function calculateGatheringScore(details: GatheringScoreDetails): number {
  return details.large_cube_count * 1 + details.small_cube_count * 1;
}

export interface TeamRankRow {
  team: {
    id: string;
    name: string;
    school: string;
    team_code: string;
  };
  scoresPerRound: { [round: number]: { score: number; timeMs: number; status: string } };
  summaryScore: number;
  summaryTimeMs: number;
  bestRoundNo?: number;
  roundsPlayedCount: number;
  rank: number;
}

export function computeLeaderboard(
  teams: { id: string; name: string; school: string; team_code: string }[],
  runs: { team_id: string; round_number: number; total_score: number; time_ms: number; status: string }[],
  rankingMode: 'best_round' | 'total_score'
): TeamRankRow[] {
  
  const leaderboard: TeamRankRow[] = teams.map(t => {
    const teamRuns = runs.filter(r => r.team_id === t.id && r.status === 'confirmed');
    const scoresPerRound: { [round: number]: { score: number; timeMs: number; status: string } } = {};
    
    teamRuns.forEach(r => {
      scoresPerRound[r.round_number] = { score: r.total_score, timeMs: r.time_ms, status: r.status };
    });

    let summaryScore = 0;
    let summaryTimeMs = 0;
    let bestRoundNo = 1;

    if (rankingMode === 'best_round') {
      let maxScore = -1;
      let minTime = Infinity;
      
      teamRuns.forEach(r => {
        if (r.total_score > maxScore) {
          maxScore = r.total_score;
          minTime = r.time_ms;
          bestRoundNo = r.round_number;
        } else if (r.total_score === maxScore && r.time_ms < minTime) {
          minTime = r.time_ms;
          bestRoundNo = r.round_number;
        }
      });

      summaryScore = maxScore === -1 ? 0 : maxScore;
      summaryTimeMs = minTime === Infinity ? 0 : minTime;
    } else {
      teamRuns.forEach(r => {
        summaryScore += r.total_score;
        summaryTimeMs += r.time_ms;
      });
    }

    return {
      team: t,
      scoresPerRound,
      summaryScore,
      summaryTimeMs,
      bestRoundNo: rankingMode === 'best_round' ? bestRoundNo : undefined,
      roundsPlayedCount: teamRuns.length,
      rank: 1
    };
  });

  leaderboard.sort((a, b) => {
    if (b.summaryScore !== a.summaryScore) {
      return b.summaryScore - a.summaryScore;
    }
    return a.summaryTimeMs - b.summaryTimeMs;
  });

  let currentRank = 1;
  for (let i = 0; i < leaderboard.length; i++) {
    if (i > 0) {
      const prev = leaderboard[i - 1];
      const curr = leaderboard[i];
      const hasEqualStats = prev.summaryScore === curr.summaryScore && prev.summaryTimeMs === curr.summaryTimeMs;
      
      if (!hasEqualStats) {
        currentRank = i + 1;
      }
    }
    leaderboard[i].rank = currentRank;
  }

  return leaderboard;
}

export function formatDuration(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10);
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
}