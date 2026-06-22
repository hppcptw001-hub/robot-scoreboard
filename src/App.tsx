import React, { useState } from 'react';
import { CreateCompetition } from './CreateCompetition';
import { WroForm } from './WroForm';
import { GatheringForm } from './GatheringForm';
import { SignaturePad } from './SignaturePad';
import { Leaderboard } from './Leaderboard';
import { CompetitionTimer } from './CompetitionTimer';
import { CompetitionEvent, Team, Run, WroScoreDetails, GatheringScoreDetails } from './types';
import { formatDuration } from './scoring';

export const App: React.FC = () => {
  const [event, setEvent] = useState<CompetitionEvent | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'record' | 'leaderboard' | 'timer'>('dashboard');

  // ข้อมูลทีมสำหรับการกรอกแบบ Manual (ตามความต้องการของทีมงาน)
  const [inputTeamName, setInputTeamName] = useState('');
  const [inputSchool, setInputSchool] = useState('');
  const [inputTeamCode, setInputTeamCode] = useState('');

  const [selectedRound, setSelectedRound] = useState(1);
  const [currentScore, setCurrentScore] = useState(0);
  const [currentDuration, setCurrentDuration] = useState(0); // หน่วยเป็น milliseconds
  const [signature, setSignature] = useState('');
  const [wroDetails, setWroDetails] = useState<WroScoreDetails | null>(null);
  const [gatheringDetails, setGatheringDetails] = useState<GatheringScoreDetails | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [successNotification, setSuccessNotification] = useState<string | null>(null);

  // ฟังก์ชันรีเซ็ตระบบทั้งหมดเพื่อกลับหน้าแรกเริ่มใหม่
  const handleResetToHome = () => {
    if (window.confirm('คุณต้องการกลับหน้าหลักเพื่อสร้างรายการแข่งขันใหม่ใช่หรือไม่? (ข้อมูลเดิมจะถูกรีเซ็ต)')) {
      setEvent(null);
      setTeams([]);
      setRuns([]);
      setActiveTab('dashboard');
      resetFormFields();
    }
  };

  // ฟังก์ชันล้างค่าฟอร์มบันทึกคะแนนเพื่อเตรียมบันทึกทีมถัดไป
  const resetFormFields = () => {
    setInputTeamName('');
    setInputSchool('');
    setInputTeamCode('');
    setCurrentScore(0);
    setCurrentDuration(0);
    setSignature('');
    setWroDetails(null);
    setGatheringDetails(null);
    setAlertMessage(null);
  };

  const handleCreateEvent = (data: any) => {
    const newEvent: CompetitionEvent = {
      id: `event-${Date.now()}`,
      status: 'not_started',
      ...data
    };
    setEvent(newEvent);
    setActiveTab('dashboard');
  };

  // ขั้นตอนการตรวจสอบและเปิดหน้ายืนยันคะแนน
  const handleRequestConfirm = () => {
    if (!inputTeamName.trim()) {
      setAlertMessage('กรุณากรอก "ชื่อทีม" ก่อนบันทึกคะแนน');
      return;
    }
    if (!inputTeamCode.trim()) {
      setAlertMessage('กรุณากรอก "รหัสทีม" ก่อนบันทึกคะแนน');
      return;
    }
    if (!signature) {
      setAlertMessage('⚠️ จำเป็นต้องมีลายเซ็นผู้แทนทีมก่อนบันทึกคะแนนเข้าระบบจัดอันดับ');
      return;
    }
    setAlertMessage(null);
    setShowConfirmModal(true);
  };

  // ขั้นตอนบันทึกผลการแข่งขัน (จะสลับเข้าสู่ตารางคะแนนแบบเรียลไทม์ทันที)
  const handleConfirmRun = () => {
    if (!event) return;

    // ตรวจสอบและสร้างข้อมูลทีมใหม่ในระบบหากยังไม่มี
    let targetTeam = teams.find(t => t.team_code === inputTeamCode.trim());
    if (!targetTeam) {
      targetTeam = {
        id: `team-${Date.now()}`,
        name: inputTeamName.trim(),
        school: inputSchool.trim() || 'ทั่วไป',
        team_code: inputTeamCode.trim()
      };
      setTeams(prev => [...prev, targetTeam!]);
    }

    const newRun: Run = {
      id: `run-${Date.now()}`,
      competition_event_id: event.id,
      team_id: targetTeam.id,
      round_number: selectedRound,
      total_score: currentScore,
      time_ms: currentDuration,
      status: 'confirmed',
      participant_signature_url: signature
    };

    setRuns(prev => [...prev, newRun]);
    setShowConfirmModal(false);

    // แจ้งเตือนบันทึกสำเร็จ
    setSuccessNotification(`บันทึกคะแนนทีม "${targetTeam.name}" เรียบร้อยแล้ว!`);
    setTimeout(() => setSuccessNotification(null), 4000);

    // ล้างค่าฟอร์มเพื่อให้สแตนด์บายกรอกทีมต่อไปได้ทันที โดยคงหน้าแท็บกรอกคะแนนไว้
    resetFormFields();
  };

  return (
    <div className="min-h-screen bg-primary-50 flex flex-col justify-between">
      <div>
        {/* ส่วนหัวของหน้า (Header) */}
        <header className="bg-white border-b border-primary-200 py-4 px-6 mb-6 shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={handleResetToHome}>
              <span className="text-2xl">🤖</span>
              <h1 className="text-xl font-black text-primary-900 tracking-wide">
                Robot Competition Scoreboard
              </h1>
            </div>
            {event && (
              <div className="flex flex-wrap gap-2 justify-center">
                {['dashboard', 'record', 'leaderboard', 'timer'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab as any);
                      setAlertMessage(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                      activeTab === tab
                        ? 'bg-primary-500 text-white'
                        : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                    }`}
                  >
                    {tab === 'dashboard' ? 'แดชบอร์ด' : tab === 'record' ? 'บันทึกคะแนน' : tab === 'leaderboard' ? 'ตารางอันดับ' : 'ควบคุมเวลา'}
                  </button>
                ))}
                <button
                  onClick={handleResetToHome}
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-100 text-danger hover:bg-red-200 transition"
                >
                  ↩️ กลับหน้าหลัก
                </button>
              </div>
            )}
          </div>
        </header>

        {/* ส่วนการแจ้งเตือนเมื่อทำงานสำเร็จ */}
        {successNotification && (
          <div className="max-w-3xl mx-auto px-4 mb-4">
            <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl shadow-md text-center font-bold text-base animate-pulse">
              ✅ {successNotification}
            </div>
          </div>
        )}

        {/* ส่วนแสดงผลข้อมูลหลัก (Main Content Area) */}
        <main className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
          {!event ? (
            <CreateCompetition onCreate={handleCreateEvent} />
          ) : (
            <div>
              {/* รายละเอียดแผงหน้าหลัก Dashboard */}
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

              {/* แท็บฟอร์มกรอกคะแนน (แบบพิมพ์กรอกข้อมูลเองตามข้อกำหนดใหม่) */}
              {activeTab === 'record' && (
                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft space-y-4">
                    <h2 className="text-2xl font-bold text-primary-900">✍️ กรอกข้อมูลผู้เข้าแข่งขันและรอบวิ่ง</h2>
                    
                    {alertMessage && (
                      <div className="p-3 bg-amber-100 border border-amber-300 text-amber-800 text-sm rounded-lg font-semibold">
                        {alertMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-semibold text-primary-900 block mb-1">ชื่อทีมหุ่นยนต์</label>
                        <input
                          type="text"
                          required
                          placeholder="พิมพ์ชื่อทีมที่เข้าแข่ง..."
                          value={inputTeamName}
                          onChange={(e) => setInputTeamName(e.target.value)}
                          className="w-full p-2.5 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-primary-900 block mb-1">โรงเรียน / สถาบัน</label>
                        <input
                          type="text"
                          placeholder="ระบุสถาบันศึกษา..."
                          value={inputSchool}
                          onChange={(e) => setInputSchool(e.target.value)}
                          className="w-full p-2.5 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-primary-900 block mb-1">รหัสทีม (Team Code)</label>
                        <input
                          type="text"
                          required
                          placeholder="ตัวอย่าง: TEAM-001"
                          value={inputTeamCode}
                          onChange={(e) => setInputTeamCode(e.target.value)}
                          className="w-full p-2.5 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="text-sm font-semibold text-primary-900 block mb-1">รอบที่ทำการแข่งขัน</label>
                        <select
                          value={selectedRound}
                          onChange={(e) => setSelectedRound(parseInt(e.target.value))}
                          className="w-full p-2.5 border border-primary-200 rounded-lg focus:ring-2"
                        >
                          {Array.from({ length: event.total_rounds }).map((_, idx) => (
                            <option key={idx + 1} value={idx + 1}>รอบที่ {idx + 1}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-end justify-end">
                        <button
                          type="button"
                          onClick={resetFormFields}
                          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition text-sm"
                        >
                          🧹 ล้างค่าทั้งหมดในฟอร์ม
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* แสดงแบบฟอร์มบันทึกคะแนนตามประเภทของทัวร์นาเมนต์ */}
                  <div className="space-y-6">
                    {event.competition_type === 'wro_2026_senior' ? (
                      <WroForm onChange={(det, score) => { setWroDetails(det); setCurrentScore(score); }} />
                    ) : (
                      <GatheringForm onChange={(det, score) => { setGatheringDetails(det); setCurrentScore(score); }} />
                    )}

                    {/* แสดงผลรวมคะแนนพิเศษ (คะแนนเด่นชัด) */}
                    <div className="bg-primary-100 rounded-card p-6 border border-primary-200 text-center shadow-soft">
                      <span className="text-sm font-bold text-primary-700 block uppercase">คะแนนประเมินปัจจุบัน</span>
                      <span className="text-6xl font-black text-primary-950 block my-1">{currentScore}</span>
                      <span className="text-xs text-primary-700 block">คำนวณคะแนนอัตโนมัติแบบเรียลไทม์</span>
                    </div>

                    {/* อุปกรณ์บันทึกข้อมูลเวลาการวิ่ง */}
                    <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft space-y-4">
                      <h3 className="text-lg font-semibold text-primary-900">เวลาการวิ่งของหุ่นยนต์ (กรอกเป็นวินาที)</h3>
                      <div className="flex gap-4 items-center">
                        <input
                          type="number"
                          placeholder="กรอกจำนวนวินาทีจริงที่ใช้ เช่น 49"
                          value={currentDuration > 0 ? currentDuration / 1000 : ''}
                          onChange={(e) => setCurrentDuration((parseInt(e.target.value) || 0) * 1000)}
                          className="p-3 border border-primary-200 rounded-lg w-full text-lg"
                        />
                        <span className="text-lg font-mono font-bold text-primary-800 whitespace-nowrap">
                          แปลงเป็น: {formatDuration(currentDuration)}
                        </span>
                      </div>
                    </div>

                    {/* ส่วนเซ็นเอกสารกำกับผลการแข่งขัน */}
                    <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft">
                      <SignaturePad
                        onSave={(base64) => {
                          setSignature(base64);
                          setAlertMessage(null);
                        }}
                        onClear={() => setSignature('')}
                      />
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={handleRequestConfirm}
                        className="flex-1 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold text-lg rounded-xl transition shadow-md"
                      >
                        ✅ บันทึกผลการแข่งขัน
                      </button>
                      <button
                        onClick={resetFormFields}
                        className="px-6 py-4 bg-red-100 hover:bg-red-200 text-danger font-bold rounded-xl transition"
                      >
                        ยกเลิก
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* แท็บตารางแสดงผลอันดับคะแนน */}
              {activeTab === 'leaderboard' && (
                <Leaderboard
                  teams={teams}
                  runs={runs}
                  rankingMode={event.ranking_mode}
                  eventName={event.name}
                />
              )}

              {/* แท็บเครื่องมือการนับเวลา */}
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

      {/* หน้าต่างขอยืนยันการประเมินคะแนน (Confirmation Modal) */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-card max-w-md w-full p-6 shadow-2xl border border-primary-200 space-y-4">
            <h3 className="text-xl font-bold text-primary-900 border-b border-primary-100 pb-2">확인 ยืนยันผลคะแนนเข้าตาราง</h3>
            <div className="space-y-2 text-sm text-primary-900">
              <p><strong>ชื่อทีม:</strong> {inputTeamName.trim()}</p>
              <p><strong>สถาบัน:</strong> {inputSchool.trim() || 'ทั่วไป'}</p>
              <p><strong>รหัสทีม:</strong> {inputTeamCode.trim()}</p>
              <p><strong>รอบการแข่งขัน:</strong> รอบที่ {selectedRound}</p>
              <p className="text-base text-primary-700"><strong>ผลคะแนนสุทธิ:</strong> {currentScore} คะแนน</p>
              <p><strong>เวลาที่ใช้:</strong> {formatDuration(currentDuration)}</p>
            </div>
            {signature && (
              <div className="border border-primary-100 rounded p-2 bg-primary-50">
                <span className="text-xs text-textSub block mb-1">ภาพยืนยันลายมือชื่อตัวแทนทีม:</span>
                <img src={signature} alt="ลายมือชื่อ" className="h-16 object-contain mx-auto" />
              </div>
            )}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleConfirmRun}
                className="flex-1 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-lg transition"
              >
                ยืนยันและนำไปจัดอันดับ
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2.5 bg-primary-100 hover:bg-primary-200 text-primary-700 font-bold rounded-lg transition"
              >
                ย้อนกลับ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ลายเซ็นลิขสิทธิ์ Footer */}
      <footer className="py-6 border-t border-primary-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto text-center px-4">
          <p className="text-sm font-medium text-primary-500">
            © 2026 Robot Competition Scoreboard — Design by Poobet
          </p>
        </div>
      </footer>
    </div>
  );
};
