import React, { useState, useEffect } from 'react';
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
};