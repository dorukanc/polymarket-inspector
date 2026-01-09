'use client';

import { Activity } from '../types';
import { useState, useEffect } from 'react';

interface ActivityTableProps {
  activities: Activity[];
  onCopyForAI: (data: any[], type: 'activity') => void;
  onDownloadCSV: (data: any[], filename: string) => void;
  copyFeedback: string | null;
  address: string;
}

export default function ActivityTable({ activities, onCopyForAI, onDownloadCSV, copyFeedback, address }: ActivityTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    setCurrentPage(1);
  }, [activities]);

  if (activities.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Transaction History</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => onCopyForAI(activities, 'activity')}
            className="text-sm bg-blue-900/50 hover:bg-blue-800 border border-blue-700 text-blue-200 px-3 py-1.5 rounded transition-colors flex items-center gap-2"
          >
            {copyFeedback === 'activity' ? <><span className="text-green-400">✓</span> Copied!</> : 'Copy for AI'}
          </button>
          <button 
              onClick={() => onDownloadCSV(activities, `activity-${address}`)}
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
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Market</th>
                <th className="px-6 py-4">Outcome</th>
                <th className="px-6 py-4 text-right">Size</th>
                <th className="px-6 py-4 text-right">Price</th>
                <th className="px-6 py-4 text-center">Tx</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {activities.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((act, idx) => (
                <tr key={idx} className="hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4 text-gray-400 text-sm">{new Date(act.timestamp).toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-300">{act.type}</td>
                  <td className="px-6 py-4 font-medium text-white max-w-sm truncate" title={act.title}>{act.title}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      act.outcome === 'Yes' ? 'bg-green-900 text-green-200' : 
                      act.outcome === 'No' ? 'bg-red-900 text-red-200' : 'bg-gray-700 text-gray-300'
                    }`}>{act.outcome}</span>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-300">{act.size.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                  <td className="px-6 py-4 text-right text-gray-300">${act.price.toFixed(4)}</td>
                  <td className="px-6 py-4 text-center">
                    {act.hash && (
                      <a href={`https://polygonscan.com/tx/${act.hash}`} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline text-sm">View</a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {activities.length > itemsPerPage && (
          <div className="flex items-center justify-between px-6 py-4 bg-gray-900/30 border-t border-gray-700">
            <span className="text-sm text-gray-400">
              Showing <span className="font-medium text-white">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-white">{Math.min(currentPage * itemsPerPage, activities.length)}</span> of <span className="font-medium text-white">{activities.length}</span> results
            </span>
            <div className="flex gap-2">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 text-sm rounded-md bg-gray-800 border border-gray-600 text-gray-300 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">Previous</button>
              <button onClick={() => setCurrentPage(p => Math.min(Math.ceil(activities.length / itemsPerPage), p + 1))} disabled={currentPage >= Math.ceil(activities.length / itemsPerPage)} className="px-3 py-1 text-sm rounded-md bg-gray-800 border border-gray-600 text-gray-300 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
