'use client';

import { Position } from '../types';

interface PositionsTableProps {
  positions: Position[];
  onCopyForAI: (data: any[], type: 'positions') => void;
  onDownloadCSV: (data: any[], filename: string) => void;
  copyFeedback: string | null;
  address: string;
}

export default function PositionsTable({ positions, onCopyForAI, onDownloadCSV, copyFeedback, address }: PositionsTableProps) {
  if (positions.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Current Positions</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => onCopyForAI(positions, 'positions')}
            className="text-sm bg-blue-900/50 hover:bg-blue-800 border border-blue-700 text-blue-200 px-3 py-1.5 rounded transition-colors flex items-center gap-2"
          >
            {copyFeedback === 'positions' ? <><span className="text-green-400">✓</span> Copied!</> : 'Copy for AI'}
          </button>
          <button 
            onClick={() => onDownloadCSV(positions, `positions-${address}`)}
            className="text-sm bg-gray-800 hover:bg-gray-700 border border-gray-600 px-3 py-1.5 rounded transition-colors"
          >
            Export CSV
          </button>
        </div>
      </div>
      <div className="bg-gray-800 rounded-xl overflow-hidden shadow-xl border border-gray-700">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-gray-900/50 text-gray-400 uppercase text-sm">
              <tr>
                <th className="px-6 py-4">Market</th>
                <th className="px-6 py-4">Outcome</th>
                <th className="px-6 py-4 text-right">Size</th>
                <th className="px-6 py-4 text-right">Avg Price</th>
                <th className="px-6 py-4 text-right">Current Price</th>
                <th className="px-6 py-4 text-right">Value (USDC)</th>
                <th className="px-6 py-4 text-right">P/L %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {positions.map((pos, idx) => {
                const pl = pos.avgPrice > 0 ? ((pos.currentPrice - pos.avgPrice) / pos.avgPrice) * 100 : 0;
                return (
                  <tr key={idx} className="hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-white max-w-sm truncate" title={pos.title}>{pos.title}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        pos.outcome === 'Yes' ? 'bg-green-900 text-green-200' : 
                        pos.outcome === 'No' ? 'bg-red-900 text-red-200' : 'bg-gray-700 text-gray-300'
                      }`}>{pos.outcome}</span>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-300">{pos.size.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                    <td className="px-6 py-4 text-right text-gray-300">${pos.avgPrice.toFixed(4)}</td>
                    <td className="px-6 py-4 text-right text-gray-300">${pos.currentPrice.toFixed(4)}</td>
                    <td className="px-6 py-4 text-right font-medium text-blue-300">${pos.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td className={`px-6 py-4 text-right font-medium ${pl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {pos.avgPrice > 0 ? `${pl > 0 ? '+' : ''}${pl.toFixed(2)}%` : '--'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
