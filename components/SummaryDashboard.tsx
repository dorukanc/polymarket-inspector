'use client';

import { Position, Activity } from '../types';

interface SummaryDashboardProps {
  positions: Position[];
  activities: Activity[];
}

export default function SummaryDashboard({ positions, activities }: SummaryDashboardProps) {
  if (positions.length === 0 && activities.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
        <div className="text-gray-400 text-sm mb-1">Portfolio Value</div>
        <div className="text-2xl font-bold text-white">
          ${positions.reduce((sum, pos) => sum + pos.value, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
        <div className="text-gray-400 text-sm mb-1">Active Positions</div>
        <div className="text-2xl font-bold text-blue-400">{positions.length}</div>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
        <div className="text-gray-400 text-sm mb-1">Volume (Recent)</div>
        <div className="text-2xl font-bold text-green-400">
          ${activities.reduce((sum, act) => sum + act.value, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </div>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
        <div className="text-gray-400 text-sm mb-1">Last Active</div>
        <div className="text-lg font-bold text-white truncate">
          {activities.length > 0 
            ? new Date(Math.max(...activities.map(a => a.timestamp))).toLocaleDateString()
            : 'N/A'}
        </div>
      </div>
    </div>
  );
}
