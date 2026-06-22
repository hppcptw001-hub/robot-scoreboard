import React, { useState, useEffect } from 'react';
import { formatDuration } from './scoring';

interface CompetitionTimerProps {
  currentRound: number;
  onStatusChange: (newStatus: 'not_started' | 'round_1' | 'break' | 'round_2' | 'finished', roundNum: number) => void;
  onTimerStop?: (timeMs: number) => void;
}

export const CompetitionTimer: React.FC<CompetitionTimerProps> = ({ currentRound, onStatusChange, onTimerStop }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [mode, setMode] = useState<'up' | 'down'>('up');
  const [limitMs, setLimitMs] = useState(120000);

  useEffect(() => {
    let interval: any = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => {
          if (mode === 'up') {
            return prev + 10;
          } else {
            const nextVal = prev - 10;
            if (nextVal <= 0) {
              setIsRunning(false);
              return 0;
            }
            return nextVal;
          }
        });
      }, 10);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTime(mode === 'up' ? 0 : limitMs);
  };

  const handleStop = () => {
    setIsRunning(false);
    if (onTimerStop) {
      onTimerStop(time);
    }
  };

  const switchMode = (newMode: 'up' | 'down') => {
    setMode(newMode);
    setTime(newMode === 'up' ? 0 : limitMs);
  };

  return (
    <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-primary-900">นาฬิกาควบคุมเวลาการแข่งขัน</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => switchMode('up')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              mode === 'up' ? 'bg-primary-500 text-white' : 'bg-primary-100 text-primary-700'
            }`}
          >
            นับขึ้น (แข่งขัน)
          </button>
          <button
            onClick={() => switchMode('down')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              mode === 'down' ? 'bg-primary-500 text-white' : 'bg-primary-100 text-primary-700'
            }`}
          >
            นับถอยหลัง (เวลาพัก)
          </button>
        </div>
      </div>

      <div className="text-center">
        <span className="text-5xl md:text-7xl font-black font-mono tracking-widest text-primary-900 block bg-primary-50 py-6 rounded-2xl border border-primary-100">
          {formatDuration(time)}
        </span>
      </div>

      <div className="flex justify-center gap-4">
        {!isRunning ? (
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-success hover:bg-green-600 text-white font-bold rounded-lg transition"
          >
            ▶️ เริ่มเวลา
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="px-6 py-3 bg-warning hover:bg-amber-600 text-white font-bold rounded-lg transition"
          >
            ⏸️ พักชั่วคราว
          </button>
        )}
        <button
          onClick={handleStop}
          className="px-6 py-3 bg-danger text-white hover:bg-red-600 font-bold rounded-lg transition"
        >
          🛑 จบแล้วส่งผลเวลา
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-3 bg-primary-100 hover:bg-primary-200 text-primary-700 font-bold rounded-lg transition"
        >
          🔄 ตั้งค่าใหม่
        </button>
      </div>

      <div className="border-t border-primary-100 pt-4 space-y-3">
        <span className="text-xs font-bold text-textSub block">ควบคุมสถานะกระบวนการแข่งขัน (สลับรอบ)</span>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          <button
            onClick={() => onStatusChange('round_1', 1)}
            className="px-2 py-2 text-xs font-bold text-white bg-primary-500 hover:bg-primary-600 rounded-lg"
          >
            เริ่มรอบที่ 1
          </button>
          <button
            onClick={() => onStatusChange('break', 1)}
            className="px-2 py-2 text-xs font-bold text-primary-700 bg-primary-100 hover:bg-primary-200 rounded-lg"
          >
            พักระหว่างรอบ
          </button>
          <button
            onClick={() => onStatusChange('round_2', 2)}
            className="px-2 py-2 text-xs font-bold text-white bg-primary-500 hover:bg-primary-600 rounded-lg"
          >
            เริ่มรอบที่ 2
          </button>
          <button
            onClick={() => onStatusChange('finished', 2)}
            className="px-2 py-2 text-xs font-bold text-white bg-primary-700 hover:bg-primary-800 rounded-lg"
          >
            จบทัวร์นาเมนต์
          </button>
        </div>
      </div>
    </div>
  );
};