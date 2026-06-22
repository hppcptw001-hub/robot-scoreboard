import React, { useState } from 'react';
import { Team, Run, RankingMode } from './types';
import { computeLeaderboard, formatDuration } from './scoring';

interface LeaderboardProps {
  teams: Team[];
  runs: Run[];
  rankingMode: RankingMode;
  eventName: string;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ teams, runs, rankingMode, eventName }) => {
  const [displayMode, setDisplayMode] = useState(false);
  const rows = computeLeaderboard(teams, runs, rankingMode);
  const topThree = rows.slice(0, 3);

  if (displayMode) {
    return (
      <div className="min-h-screen bg-primary-900 text-white p-8 flex flex-col justify-between">
        <div className="flex justify-between items-center mb-8 border-b border-primary-800 pb-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary-100">{eventName} - อันดับเรียลไทม์</h1>
          <button
            onClick={() => setDisplayMode(false)}
            className="px-4 py-2 bg-primary-800 hover:bg-primary-700 text-white text-lg font-semibold rounded-lg transition"
          >
            ออกจากหน้าจอแสดงผล
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto w-full my-auto items-end h-[60vh]">
          {topThree[1] ? (
            <div className="flex flex-col items-center">
              <span className="text-2xl font-semibold mb-2">{topThree[1].team.name}</span>
              <div className="bg-primary-700 w-full h-44 rounded-t-2xl flex flex-col justify-center items-center p-4 border border-primary-500 shadow-lg">
                <span className="text-5xl font-black mb-1">2</span>
                <span className="text-2xl font-bold text-success">{topThree[1].summaryScore} คะแนน</span>
                <span className="text-base text-primary-200">{formatDuration(topThree[1].summaryTimeMs)}</span>
              </div>
            </div>
          ) : <div />}

          {topThree[0] ? (
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black mb-2 text-warning">🏆 {topThree[0].team.name}</span>
              <div className="bg-primary-500 w-full h-60 rounded-t-2xl flex flex-col justify-center items-center p-4 border border-primary-300 shadow-2xl relative">
                <span className="text-7xl font-black mb-1">1</span>
                <span className="text-3xl font-bold text-yellow-300">{topThree[0].summaryScore} คะแนน</span>
                <span className="text-lg text-primary-100">{formatDuration(topThree[0].summaryTimeMs)}</span>
              </div>
            </div>
          ) : <div />}

          {topThree[2] ? (
            <div className="flex flex-col items-center">
              <span className="text-2xl font-semibold mb-2">{topThree[2].team.name}</span>
              <div className="bg-primary-800 w-full h-32 rounded-t-2xl flex flex-col justify-center items-center p-4 border border-primary-600 shadow-lg">
                <span className="text-4xl font-black mb-1">3</span>
                <span className="text-xl font-bold text-success">{topThree[2].summaryScore} คะแนน</span>
                <span className="text-base text-primary-300">{formatDuration(topThree[2].summaryTimeMs)}</span>
              </div>
            </div>
          ) : <div />}
        </div>
        
        <div className="text-center text-primary-300 text-sm py-4 border-t border-primary-800">
          © 2026 Robot Competition Scoreboard — Design by Poobet
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary-900">ตารางคะแนนแบบ Realtime</h2>
          <p className="text-sm text-textSub">สรุปผลด้วยโหมดการจัดอันดับ: {rankingMode === 'best_round' ? 'ใช้คะแนนรอบที่ดีที่สุด' : 'รวมคะแนนสะสมทุกรอบ'}</p>
        </div>
        <button
          onClick={() => setDisplayMode(true)}
          className="px-5 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition shadow-md"
        >
          🖥️ เปิดสำหรับหน้าจอโปรเจกเตอร์
        </button>
      </div>

      {topThree.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topThree.map((row, idx) => (
            <div
              key={row.team.id}
              className={`bg-white border-2 rounded-card p-6 shadow-soft flex flex-col justify-between relative overflow-hidden ${
                idx === 0 ? 'border-amber-400' : idx === 1 ? 'border-slate-300' : 'border-amber-600'
              }`}
            >
              <div className="absolute top-2 right-2 text-4xl font-black opacity-10">#{idx + 1}</div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary-500">อันดับที่ {row.rank}</span>
                <h3 className="text-xl font-bold text-primary-900 mt-1">{row.team.name}</h3>
                <span className="text-xs text-textSub block">{row.team.school}</span>
              </div>
              <div className="mt-4 bg-primary-50 rounded-xl p-3 flex justify-between items-center">
                <div>
                  <span className="text-xs text-textSub block">คะแนนสรุป</span>
                  <span className="text-2xl font-extrabold text-primary-700">{row.summaryScore}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-textSub block">เวลาที่ใช้</span>
                  <span className="text-sm font-semibold text-primary-900">{formatDuration(row.summaryTimeMs)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white border border-primary-200 rounded-card overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary-50 text-primary-900 border-b border-primary-200 font-semibold text-sm">
                <th className="p-4 w-16 text-center">อันดับ</th>
                <th className="p-4">ทีม (สถาบันการศึกษา)</th>
                <th className="p-4">รหัสทีม</th>
                <th className="p-4 text-center">รอบที่ร่วมแข่ง</th>
                <th className="p-4 text-right">เวลาสรุป</th>
                <th className="p-4 text-right">คะแนนรวม</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-100">
              {rows.map((row) => (
                <tr key={row.team.id} className="hover:bg-primary-50 transition text-sm text-primary-900">
                  <td className="p-4 text-center font-bold">
                    {row.rank === 1 ? '🥇' : row.rank === 2 ? '🥈' : row.rank === 3 ? '🥉' : row.rank}
                  </td>
                  <td className="p-4">
                    <div className="font-semibold">{row.team.name}</div>
                    <div className="text-xs text-textSub">{row.team.school}</div>
                  </td>
                  <td className="p-4 font-mono">{row.team.team_code}</td>
                  <td className="p-4 text-center font-semibold">{row.roundsPlayedCount}</td>
                  <td className="p-4 text-right font-mono font-medium">{formatDuration(row.summaryTimeMs)}</td>
                  <td className="p-4 text-right font-extrabold text-primary-700 text-base">{row.summaryScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};