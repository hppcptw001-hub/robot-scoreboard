import React, { useState, useEffect } from 'react';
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
};