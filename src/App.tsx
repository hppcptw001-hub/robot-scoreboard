import React, { useState } from 'react';
import { CreateCompetition } from './CreateCompetition';
import { WroForm } from './WroForm';
import { GatheringForm } from './GatheringForm';
import { SignaturePad } from './SignaturePad';
import { Leaderboard } from './Leaderboard';
import { CompetitionTimer } from './CompetitionTimer';
import { CompetitionEvent, Team, Run, WroScoreDetails, GatheringScoreDetails } from './types';
import { formatDuration } from './scoring';

const initialTeams: Team[] = [
  { id: '1', name: 'หุ่นยนต์มดตะนอย', school: 'โรงเรียนวิทยาศาสตร์อัจฉริยะ', team_code: 'TEAM-001' },
  { id: '2', name: 'Space Builder', school: 'โรงเรียนเทคโนโลยีล้ำสมัย', team_code: 'TEAM-002' },
  { id: '3', name: 'Cyber Crab', school: 'วิทยาลัยเทคนิคพลาซ่า', team_code: 'TEAM-003' },
  { id: '4', name: 'ลูกพระอินทร์ V2', school: 'โรงเรียนมัธยมสาธิตฯ', team_code: 'TEAM-004' },
  { id: '5', name: 'RoboCop Junior', school: 'โรงเรียนสาธิตวิทยาการ', team_code: 'TEAM-005' },
  { id: '6', name: 'Delta Force', school: 'โรงเรียนประชารัฐพัฒนา', team_code: 'TEAM-006' },
  { id: '7', name: 'Alpha Team', school: 'โรงเรียนสวนอนันต์', team_code: 'TEAM-007' },
  { id: '8', name: 'ไททัน บอท', school: 'โรงเรียนกรุงเทพนวัตกรรม', team_code: 'TEAM-008' },
  { id: '9', name: 'เยลลี่แมน', school: 'โรงเรียนมัธยมปลายวิทยาการ', team_code: 'TEAM-009' },
  { id: '10', name: 'พายุหมุน 101', school: 'โรงเรียนนครเทคโนโลยี', team_code: 'TEAM-010' }
];

export const App: React.FC = () => {
  const [event, setEvent] = useState<CompetitionEvent | null>(null);
  const [teams] = useState<Team[]>(initialTeams);
  const [runs, setRuns] = useState<Run[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'record' | 'leaderboard' | 'timer'>('dashboard');

  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [selectedRound, setSelectedRound] = useState(1);
  const [currentScore, setCurrentScore] = useState(0);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [signature, setSignature] = useState('');
  const [, setWroDetails] = useState<WroScoreDetails | null>(null);
  const [, setGatheringDetails] = useState<GatheringScoreDetails | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleCreateEvent = (data: any) => {
    const newEvent: CompetitionEvent = {
      id: 'mock-event-id',
      status: 'not_started',
      ...data
    };
    setEvent(newEvent);
    setActiveTab('dashboard');
  };

  const handleConfirmRun = () => {
    if (!selectedTeamId || !signature) return;

    const newRun: Run = {
      id: `run-${Date.now()}`,
      competition_event_id: event?.id || '',
      team_id: selectedTeamId,
      round_number: selectedRound,
      total_score: currentScore,
      time_ms: currentDuration,
      status: 'confirmed',
      participant_signature_url: signature
    };

    setRuns(prev => [...prev, newRun]);
    setShowConfirmModal(false);
    setSelectedTeamId('');
    setSignature('');
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-primary-50 flex flex-col justify-between">
      <div>
        <header className="bg-white border-b border-primary-200 py-4 px-6 mb-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <h1 className="text-xl font-bold text-primary-700 tracking-wide">
              🤖 Robot Competition Scoreboard
            </h1>
            {event && (
              <div className="flex space-x-2">
                {['dashboard', 'record', 'leaderboard', 'timer'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      activeTab === tab
                        ? 'bg-primary-500 text-white'
                        : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                    }`}
                  >
                    {tab === 'dashboard' ? 'แดชบอร์ด' : tab === 'record' ? 'บันทึกคะแนน' : tab === 'leaderboard' ? 'ตารางอันดับ' : 'ควบคุมเวลา'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
          {!event ? (
            <CreateCompetition onCreate={handleCreateEvent} />
          ) : (
            <div>
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft">
                    <span className="text-xs font-bold text-primary-500 uppercase">ทัวร์นาเมนต์ที่กำลังดำเนินการ</span>
                    <h2 className="text-3xl font-black text-primary-900 mt-1">{event.name}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                      <div className="p-3 bg-primary-50 rounded-lg">
                        <span className="text-xs text-textSub block">ประเภทสนาม</span>
                        <span className="text-base font-bold text-primary-900">
                          {event.competition_type === 'wro_2026_senior' ? 'WRO 2026 Senior' : 'Gathering & Athletics'}
                        </span>
                      </div>
                      <div className="p-3 bg-primary-50 rounded-lg">
                        <span className="text-xs text-textSub block">จำนวนรอบแข่ง</span>
                        <span className="text-base font-bold text-primary-900">{event.total_rounds} รอบ</span>
                      </div>
                      <div className="p-3 bg-primary-50 rounded-lg">
                        <span className="text-xs text-textSub block">ระบบการจัดอันดับ</span>
                        <span className="text-base font-bold text-primary-900">
                          {event.ranking_mode === 'best_round' ? 'รอบที่ดีที่สุด' : 'รวมผลคะแนนทั้งหมด'}
                        </span>
                      </div>
                      <div className="p-3 bg-primary-50 rounded-lg">
                        <span className="text-xs text-textSub block">สถานะปัจจุบัน</span>
                        <span className="text-base font-bold text-success capitalize">{event.status}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <button
                      onClick={() => setActiveTab('record')}
                      className="bg-white border border-primary-200 hover:border-primary-500 rounded-card p-6 shadow-soft text-left transition flex justify-between items-center"
                    >
                      <div>
                        <h4 className="text-lg font-bold text-primary-900">🎯 บันทึกผลการแข่งขัน</h4>
                        <p className="text-xs text-textSub mt-1">กรอกข้อมูลคะแนนรายทีมและลงชื่อยืนยันผล</p>
                      </div>
                      <span className="text-2xl">📝</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('leaderboard')}
                      className="bg-white border border-primary-200 hover:border-primary-500 rounded-card p-6 shadow-soft text-left transition flex justify-between items-center"
                    >
                      <div>
                        <h4 className="text-lg font-bold text-primary-900">📊 ตารางคะแนนสด</h4>
                        <p className="text-xs text-textSub mt-1">อันดับร่วมและการจัดอันดับตามคะแนนและวินาที</p>
                      </div>
                      <span className="text-2xl">🏆</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('timer')}
                      className="bg-white border border-primary-200 hover:border-primary-500 rounded-card p-6 shadow-soft text-left transition flex justify-between items-center"
                    >
                      <div>
                        <h4 className="text-lg font-bold text-primary-900">⏱️ ตัวควบคุมทัวร์นาเมนต์</h4>
                        <p className="text-xs text-textSub mt-1">ควบคุมรอบวิ่ง เวลาพัก และเริ่มหยุดเวลาการวิ่ง</p>
                      </div>
                      <span className="text-2xl">⏱️</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'record' && (
                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft space-y-4">
                    <h2 className="text-2xl font-bold text-primary-900">บันทึกผลการทดสอบรอบการแข่งขัน</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-semibold text-primary-900 block mb-1">เลือกทีมเข้าร่วมแข่ง</label>
                        <select
                          value={selectedTeamId}
                          onChange={(e) => setSelectedTeamId(e.target.value)}
                          className="w-full p-2.5 border border-primary-200 rounded-lg"
                        >
                          <option value="">-- กรุณาเลือกทีม --</option>
                          {teams.map(t => (
                            <option key={t.id} value={t.id}>{t.name} ({t.school})</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-primary-900 block mb-1">รอบที่ทำการแข่ง</label>
                        <select
                          value={selectedRound}
                          onChange={(e) => setSelectedRound(parseInt(e.target.value))}
                          className="w-full p-2.5 border border-primary-200 rounded-lg"
                        >
                          {Array.from({ length: event.total_rounds }).map((_, idx) => (
                            <option key={idx + 1} value={idx + 1}>รอบที่ {idx + 1}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {selectedTeamId && (
                    <div className="space-y-6">
                      {event.competition_type === 'wro_2026_senior' ? (
                        <WroForm onChange={(det, score) => { setWroDetails(det); setCurrentScore(score); }} />
                      ) : (
                        <GatheringForm onChange={(det, score) => { setGatheringDetails(det); setCurrentScore(score); }} />
                      )}

                      <div className="bg-primary-100 rounded-card p-6 border border-primary-200 text-center shadow-soft">
                        <span className="text-sm font-bold text-primary-700 block uppercase">คะแนนประเมินปัจจุบัน</span>
                        <span className="text-6xl font-black text-primary-950 block my-1">{currentScore}</span>
                        <span className="text-xs text-primary-700 block">คำนวณคะแนนอัตโนมัติจากผู้บันทึก</span>
                      </div>

                      <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft space-y-4">
                        <h3 className="text-lg font-semibold text-primary-900">เวลาการวิ่งของหุ่นยนต์ (MM:SS:MS)</h3>
                        <div className="flex gap-4 items-center">
                          <input
                            type="number"
                            placeholder="กรอกวินาทีทั้งหมด เช่น 45"
                            onChange={(e) => setCurrentDuration((parseInt(e.target.value) || 0) * 1000)}
                            className="p-3 border border-primary-200 rounded-lg w-full"
                          />
                          <span className="text-lg font-mono font-bold text-primary-800">
                            แปลงเป็น: {formatDuration(currentDuration)}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft">
                        <SignaturePad
                          onSave={(base64) => setSignature(base64)}
                          onClear={() => setSignature('')}
                        />
                      </div>

                      <div className="flex gap-4">
                        <button
                          onClick={() => setShowConfirmModal(true)}
                          disabled={!selectedTeamId || !signature}
                          className="flex-1 py-4 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-200 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl transition shadow-md"
                        >
                          บันทึกผลการแข่งขัน
                        </button>
                        <button
                          onClick={() => { setSelectedTeamId(''); setSignature(''); }}
                          className="px-6 py-4 bg-red-100 hover:bg-red-200 text-danger font-bold rounded-xl transition"
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'leaderboard' && (
                <Leaderboard
                  teams={teams}
                  runs={runs}
                  rankingMode={event.ranking_mode}
                  eventName={event.name}
                />
              )}

              {activeTab === 'timer' && (
                <div className="max-w-xl mx-auto">
                  <CompetitionTimer
                    currentRound={selectedRound}
                    onStatusChange={(status) => setEvent(prev => prev ? { ...prev, status } : null)}
                    onTimerStop={(timeMs) => {
                      setCurrentDuration(timeMs);
                      setActiveTab('record');
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <footer className="py-6 border-t border-primary-200 bg-white">
        <div className="max-w-7xl mx-auto text-center px-4">
          <p className="text-sm font-medium text-primary-500">
            © 2026 Robot Competition Scoreboard — Design by Poobet
          </p>
        </div>
      </footer>
    </div>
  );
};