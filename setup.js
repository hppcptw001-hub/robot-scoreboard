const fs = require('fs');
const path = require('path');

// 1. ฟังก์ชันสร้างโฟลเดอร์และไฟล์แบบอัตโนมัติ
function writeFile(filePath, content) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content.trim(), 'utf8');
  console.log(`[สร้างสำเร็จ] ${filePath}`);
}

console.log("กำลังเริ่มสร้างไฟล์ระบบ Robot Competition Scoreboard...");

// ==========================================
// 1. package.json
// ==========================================
writeFile('package.json', `{
  "name": "robot-competition-scoreboard",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "typescript": "^5.2.2",
    "vite": "^5.2.11"
  }
}`);

// ==========================================
// 2. tsconfig.json
// ==========================================
writeFile('tsconfig.json', `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ScriptHost", "ES2020"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}`);

// ==========================================
// 3. tailwind.config.ts
// ==========================================
writeFile('tailwind.config.ts', `import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F7F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#2E1065'
        },
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        neutralBg: '#FFFFFF',
        textMain: '#2E1065',
        textSub: '#6B7280'
      },
      borderRadius: {
        'card': '16px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(139, 92, 246, 0.05), 0 2px 8px -1px rgba(139, 92, 246, 0.03)',
      }
    },
  },
  plugins: [],
} satisfies Config`);

// ==========================================
// 4. postcss.config.js
// ==========================================
writeFile('postcss.config.js', `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`);

// ==========================================
// 5. vite.config.ts
// ==========================================
writeFile('vite.config.ts', `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`);

// ==========================================
// 6. index.html
// ==========================================
writeFile('index.html', `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Robot Competition Scoreboard</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
    <style>
      body {
        font-family: 'Sarabun', sans-serif;
      }
    </style>
  </head>
  <body class="bg-[#F7F3FF] text-[#2E1065] antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`);

// ==========================================
// 7. src/index.css
// ==========================================
writeFile('src/index.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

input[type="number"], select, input[type="text"], input[type="date"], input[type="time"] {
  @apply bg-white border border-[#DDD6FE] rounded-lg p-3 text-base text-[#2E1065] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-all;
}

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type=number] {
  -moz-appearance: textfield;
}`);

// ==========================================
// 8. src/main.tsx
// ==========================================
writeFile('src/main.tsx', `import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`);

// ==========================================
// 9. src/types.ts
// ==========================================
writeFile('src/types.ts', `export type CompetitionType = 'wro_2026_senior' | 'robot_gathering_athletics';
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
}`);

// ==========================================
// 10. src/scoring.ts
// ==========================================
writeFile('src/scoring.ts', `import { WroScoreDetails, GatheringScoreDetails } from './types';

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
  return \`\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}:\${milliseconds.toString().padStart(2, '0')}\`;
}`);

// ==========================================
// 11. src/SignaturePad.tsx
// ==========================================
writeFile('src/SignaturePad.tsx', `import React, { useRef, useState, useEffect } from 'react';

interface SignaturePadProps {
  onSave: (base64Data: string) => void;
  onClear: () => void;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({ onSave, onClear }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#2E1065';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const pos = getEventPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getEventPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      onSave(canvas.toDataURL('image/png'));
    }
  };

  const getEventPos = (e: any, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    onClear();
  };

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-base font-semibold text-primary-900">ลายเซ็นผู้แทนผู้เข้าแข่งขัน</label>
      <div className="border border-primary-200 rounded-lg overflow-hidden bg-white">
        <canvas
          ref={canvasRef}
          width={500}
          height={180}
          className="w-full h-44 cursor-crosshair touch-none"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      <button
        type="button"
        onClick={clearCanvas}
        className="self-end px-3 py-1 text-xs bg-primary-100 hover:bg-primary-200 text-primary-700 font-medium rounded-md transition"
      >
        ล้างลายเซ็น
      </button>
    </div>
  );
};`);

// ==========================================
// 12. src/WroForm.tsx
// ==========================================
writeFile('src/WroForm.tsx', `import React, { useState, useEffect } from 'react';
import { WroScoreDetails } from './types';
import { calculateWroScore } from './scoring';

interface WroFormProps {
  onChange: (details: WroScoreDetails, totalScore: number) => void;
}

export const WroForm: React.FC<WroFormProps> = ({ onChange }) => {
  const [details, setDetails] = useState<WroScoreDetails>({
    rectangular_trowel_status: 'none',
    cement_bowl_status: 'none',
    masonry_trowel_status: 'none',
    mosaic_correct_count: 0,
    mosaic_incorrect_count: 0,
    cement_element_count: 0,
    barrier_1_ok: true,
    barrier_2_ok: true,
    barrier_3_ok: true,
    barrier_4_ok: true,
  });

  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    const total = calculateWroScore(details);
    onChange(details, total);
  }, [details]);

  const updateField = (key: keyof WroScoreDetails, value: any) => {
    if (key === 'mosaic_correct_count' || key === 'mosaic_incorrect_count') {
      const parsedValue = parseInt(value) || 0;
      const targetCorrect = key === 'mosaic_correct_count' ? parsedValue : details.mosaic_correct_count;
      const targetIncorrect = key === 'mosaic_incorrect_count' ? parsedValue : details.mosaic_incorrect_count;

      if (targetCorrect + targetIncorrect > 12) {
        setValidationError('จำนวน Mosaic รวมกัน (ถูกต้อง + ไม่ถูกต้อง) ห้ามเกิน 12 ชิ้น');
        return;
      } else {
        setValidationError(null);
      }
    }

    if (key === 'cement_element_count') {
      const val = Math.min(40, Math.max(0, parseInt(value) || 0));
      setDetails(prev => ({ ...prev, [key]: val }));
      return;
    }

    setDetails(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {validationError && (
        <div className="p-3 bg-red-100 border border-red-200 text-red-700 text-sm rounded-md font-semibold">
          {validationError}
        </div>
      )}

      <div className="bg-white border border-primary-200 rounded-card p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-primary-900 mb-4 border-b border-primary-100 pb-2">หมวด 1: จัดเตรียม Tools (คะแนนเต็มหมวด 45)</h3>
        <div className="space-y-4">
          {[
            { label: '1. Rectangular Trowel ใน Sponsor Area โดยสมบูรณ์', key: 'rectangular_trowel_status' },
            { label: '2. Cement Bowl ใน Parking Space โดยสมบูรณ์', key: 'cement_bowl_status' },
            { label: '3. Masonry Trowel ใน Start Area โดยสมบูรณ์', key: 'masonry_trowel_status' }
          ].map(field => (
            <div key={field.key} className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-2 rounded-lg hover:bg-primary-50">
              <span className="text-base text-primary-900 font-medium">{field.label}</span>
              <div className="flex gap-4">
                {['none', 'partial', 'complete'].map(status => (
                  <label key={status} className="flex items-center space-x-2 cursor-pointer text-sm">
                    <input
                      type="radio"
                      name={field.key}
                      checked={details[field.key as keyof WroScoreDetails] === status}
                      onChange={() => updateField(field.key as keyof WroScoreDetails, status)}
                      className="w-5 h-5 text-primary-500 border-primary-200 focus:ring-primary-500"
                    />
                    <span>{status === 'complete' ? 'สมบูรณ์ (15)' : status === 'partial' ? 'บางส่วน (5)' : 'ไม่ได้คะแนน'}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-primary-200 rounded-card p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-primary-900 mb-4 border-b border-primary-100 pb-2">หมวด 2: จัดวาง Mosaic ให้เข้าที่ (คะแนนเต็มหมวด 120)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-1">
            <label className="text-base font-medium text-primary-900">Mosaic Tile ในเฟรมถูกต้อง (ชิ้นละ 10 คะแนน, สูงสุด 12 ชิ้น)</label>
            <input
              type="number"
              min={0}
              max={12}
              value={details.mosaic_correct_count}
              onChange={(e) => updateField('mosaic_correct_count', e.target.value)}
              className="p-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="text-base font-medium text-primary-900">Mosaic Tile ในเฟรมไม่ถูกต้อง (ชิ้นละ 5 คะแนน)</label>
            <input
              type="number"
              min={0}
              max={12}
              value={details.mosaic_incorrect_count}
              onChange={(e) => updateField('mosaic_incorrect_count', e.target.value)}
              className="p-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-primary-200 rounded-card p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-primary-900 mb-4 border-b border-primary-100 pb-2">หมวด 3: นำส่ง Cement ไปยังจุดหมาย (คะแนนเต็มหมวด 40)</h3>
        <div className="flex flex-col space-y-2">
          <label className="text-base font-medium text-primary-900">Cement Element สัมผัสพื้นที่เป้าหมายสีเดียวกันโดยสมบูรณ์ (ชิ้นละ 1 คะแนน, สูงสุด 40 ชิ้น)</label>
          <input
            type="number"
            min={0}
            max={40}
            value={details.cement_element_count}
            onChange={(e) => updateField('cement_element_count', e.target.value)}
            className="p-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div className="bg-white border border-primary-200 rounded-card p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-primary-900 mb-4 border-b border-primary-100 pb-2">หมวด 4: คะแนนโบนัส (คะแนนเต็มหมวด 28)</h3>
        <span className="text-sm text-gray-500 block mb-3">Barrier ไม่เสียหายหรือถูกเคลื่อนย้าย (จุดละ 7 คะแนน)</span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: 'barrier_1_ok', label: 'Barrier ที่ 1' },
            { id: 'barrier_2_ok', label: 'Barrier ที่ 2' },
            { id: 'barrier_3_ok', label: 'Barrier ที่ 3' },
            { id: 'barrier_4_ok', label: 'Barrier ที่ 4' },
          ].map(b => (
            <label key={b.id} className="flex items-center space-x-2 p-3 border border-primary-100 rounded-lg hover:bg-primary-50 cursor-pointer">
              <input
                type="checkbox"
                checked={details[b.id as keyof WroScoreDetails] as boolean}
                onChange={(e) => updateField(b.id as keyof WroScoreDetails, e.target.checked)}
                className="w-5 h-5 text-primary-500 border-primary-200 focus:ring-primary-500 rounded"
              />
              <span className="text-sm font-semibold text-primary-900">{b.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};`);

// ==========================================
// 13. src/GatheringForm.tsx
// ==========================================
writeFile('src/GatheringForm.tsx', `import React, { useState, useEffect } from 'react';
import { GatheringScoreDetails } from './types';
import { calculateGatheringScore } from './scoring';

interface GatheringFormProps {
  onChange: (details: GatheringScoreDetails, totalScore: number) => void;
}

export const GatheringForm: React.FC<GatheringFormProps> = ({ onChange }) => {
  const [details, setDetails] = useState<GatheringScoreDetails>({
    large_cube_count: 0,
    small_cube_count: 0,
  });

  useEffect(() => {
    const total = calculateGatheringScore(details);
    onChange(details, total);
  }, [details]);

  const updateField = (key: keyof GatheringScoreDetails, valStr: string) => {
    const val = Math.max(0, parseInt(valStr) || 0);
    setDetails(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div className="bg-white border border-primary-200 rounded-card p-6 shadow-soft space-y-6">
      <h3 className="text-xl font-semibold text-primary-900 border-b border-primary-100 pb-2">คะแนนลูกบาศก์ภารกิจ</h3>
      <p className="text-sm text-textSub">กติกา: ลูกบาศก์ใหญ่ 1 ชิ้น = 1 คะแนน | ลูกบาศก์เล็ก 1 ชิ้น = 1 คะแนน</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col space-y-2 p-4 bg-primary-50 rounded-xl border border-primary-100">
          <label className="text-base font-semibold text-primary-900">จำนวนลูกบาศก์ขนาดใหญ่</label>
          <input
            type="number"
            min={0}
            value={details.large_cube_count}
            onChange={(e) => updateField('large_cube_count', e.target.value)}
            className="p-3 border border-primary-200 rounded-lg w-full text-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
          />
          <span className="text-sm font-semibold text-primary-700">คะแนนหมวดนี้: {details.large_cube_count} คะแนน</span>
        </div>

        <div className="flex flex-col space-y-2 p-4 bg-primary-50 rounded-xl border border-primary-100">
          <label className="text-base font-semibold text-primary-900">จำนวนลูกบาศก์ขนาดเล็ก</label>
          <input
            type="number"
            min={0}
            value={details.small_cube_count}
            onChange={(e) => updateField('small_cube_count', e.target.value)}
            className="p-3 border border-primary-200 rounded-lg w-full text-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
          />
          <span className="text-sm font-semibold text-primary-700">คะแนนหมวดนี้: {details.small_cube_count} คะแนน</span>
        </div>
      </div>
    </div>
  );
};`);

// ==========================================
// 14. src/Leaderboard.tsx
// ==========================================
writeFile('src/Leaderboard.tsx', `import React, { useState } from 'react';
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
              className={\`bg-white border-2 rounded-card p-6 shadow-soft flex flex-col justify-between relative overflow-hidden \${
                idx === 0 ? 'border-amber-400' : idx === 1 ? 'border-slate-300' : 'border-amber-600'
              }\`}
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
};`);

// ==========================================
// 15. src/CompetitionTimer.tsx
// ==========================================
writeFile('src/CompetitionTimer.tsx', `import React, { useState, useEffect } from 'react';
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
            className={\`px-3 py-1 text-xs font-semibold rounded-md transition \${
              mode === 'up' ? 'bg-primary-500 text-white' : 'bg-primary-100 text-primary-700'
            }\`}
          >
            นับขึ้น (แข่งขัน)
          </button>
          <button
            onClick={() => switchMode('down')}
            className={\`px-3 py-1 text-xs font-semibold rounded-md transition \${
              mode === 'down' ? 'bg-primary-500 text-white' : 'bg-primary-100 text-primary-700'
            }\`}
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
};`);

// ==========================================
// 16. src/CreateCompetition.tsx
// ==========================================
writeFile('src/CreateCompetition.tsx', `import React, { useState } from 'react';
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
};`);

// ==========================================
// 17. src/App.tsx
// ==========================================
writeFile('src/App.tsx', `import React, { useState } from 'react';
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
      id: \`run-\${Date.now()}\`,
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
                    className={\`px-4 py-2 rounded-lg text-sm font-semibold transition \${
                      activeTab === tab
                        ? 'bg-primary-500 text-white'
                        : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                    }\`}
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
};`);

console.log("---------------------------------------------");
console.log("สรุปผล: ไฟล์ทั้งหมดของระบบจัดทำสำเร็จเรียบร้อยแล้ว!");
console.log("ขั้นตอนถัดไปในโฟลเดอร์นี้:");
console.log("1. รันคำสั่ง: npm install");
console.log("2. รันคำสั่ง: npm run dev เพื่อทดสอบใช้งานหน้าเว็บ");
console.log("---------------------------------------------");