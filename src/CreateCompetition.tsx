import React, { useState } from 'react';
import { CompetitionType, RankingMode } from './types';

interface CreateCompetitionProps {
  onCreate: (eventData: {
    name: string;
    competition_type: CompetitionType;
    total_rounds: number;
    ranking_mode: RankingMode;
    competition_date: string;
    practice_start_time: string;
    practice_end_time: string;
  }) => void;
}

export const CreateCompetition: React.FC<CreateCompetitionProps> = ({ onCreate }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<CompetitionType>('wro_2026_senior');
  const [rounds, setRounds] = useState(2);
  const [rankingMode, setRankingMode] = useState<RankingMode>('best_round');
  const [date, setDate] = useState(new Date().toISOString().substring(0, 10));
  const [startPractice, setStartPractice] = useState('09:00');
  const [endPractice, setEndPractice] = useState('11:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({
      name,
      competition_type: type,
      total_rounds: rounds,
      ranking_mode: rankingMode,
      competition_date: date,
      practice_start_time: startPractice,
      practice_end_time: endPractice,
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border border-primary-200 rounded-card p-6 md:p-8 shadow-soft">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-primary-900 mb-2">Robot Competition Scoreboard</h1>
        <p className="text-sm text-textSub">
          ระบบจัดการคะแนนและอันดับแบบเรียลไทม์เพื่อส่งเสริมการเขียนโปรแกรมควบคุมหุ่นยนต์ของเยาวชน
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="text-base font-semibold text-primary-900 block mb-1">ชื่อรายการแข่งขัน</label>
          <input
            type="text"
            required
            placeholder="ตัวอย่าง: WRO จังหวัดนครราชสีมา 2026"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-base font-semibold text-primary-900 block mb-1">ประเภทสนาม</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as CompetitionType)}
              className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="wro_2026_senior">WRO 2026 Senior</option>
              <option value="robot_gathering_athletics">Robot Gathering & Athletics</option>
            </select>
          </div>

          <div>
            <label className="text-base font-semibold text-primary-900 block mb-1">จำนวนรอบการแข่งขัน</label>
            <select
              value={rounds}
              onChange={(e) => setRounds(parseInt(e.target.value))}
              className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value={1}>1 รอบ</option>
              <option value={2}>2 รอบ</option>
              <option value={3}>3 รอบ</option>
              <option value={4}>4 รอบ</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-base font-semibold text-primary-900 block mb-2">รูปแบบการจัดอันดับ</label>
          <div className="flex gap-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                checked={rankingMode === 'best_round'}
                onChange={() => setRankingMode('best_round')}
                className="w-5 h-5 text-primary-500"
              />
              <span className="text-sm font-semibold">ใช้คะแนนรอบที่ดีที่สุด (Best Round)</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                checked={rankingMode === 'total_score'}
                onChange={() => setRankingMode('total_score')}
                className="w-5 h-5 text-primary-500"
              />
              <span className="text-sm font-semibold">รวมคะแนนสะสมทุกรอบ (Total Score)</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-base font-semibold text-primary-900 block mb-1">วันที่แข่งขัน</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 border border-primary-200 rounded-lg"
            />
          </div>
          <div>
            <label className="text-base font-semibold text-primary-900 block mb-1">เริ่มซ้อม</label>
            <input
              type="time"
              required
              value={startPractice}
              onChange={(e) => setStartPractice(e.target.value)}
              className="w-full p-3 border border-primary-200 rounded-lg"
            />
          </div>
          <div>
            <label className="text-base font-semibold text-primary-900 block mb-1">สิ้นสุดซ้อม</label>
            <input
              type="time"
              required
              value={endPractice}
              onChange={(e) => setEndPractice(e.target.value)}
              className="w-full p-3 border border-primary-200 rounded-lg"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold text-lg rounded-xl transition shadow-lg"
        >
          เริ่มจัดการแข่งขัน
        </button>
      </form>
    </div>
  );
};