'use client';

import { useState } from 'react';
import { Position, Activity } from '../types';
import { fetchPositions, fetchActivity } from '../lib/api';
import { downloadCSV, copyToClipboard } from '../lib/utils';
import SearchBar from '../components/SearchBar';
import SummaryDashboard from '../components/SummaryDashboard';
import PositionsTable from '../components/PositionsTable';
import ActivityTable from '../components/ActivityTable';

export default function Home() {
  const [address, setAddress] = useState('');
  const [positions, setPositions] = useState<Position[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!address) return;
    setLoading(true);
    setError('');
    setPositions([]);
    setActivities([]);
    setCopyFeedback(null);

    try {
      const [posData, actData] = await Promise.all([
        fetchPositions(address),
        fetchActivity(address)
      ]);
      setPositions(posData);
      setActivities(actData);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyForAI = async (data: any[], type: 'positions' | 'activity') => {
    const success = await copyToClipboard(data);
    if (success) {
      setCopyFeedback(type);
      setTimeout(() => setCopyFeedback(null), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
      <main className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-blue-400">Polymarket Inspector</h1>
          <p className="text-gray-400">View positions and full history for any Polygon wallet address</p>
        </div>

        <SearchBar 
          address={address} 
          setAddress={setAddress} 
          onSearch={handleSearch} 
          loading={loading} 
        />

        {error && (
          <div className="bg-red-900/50 border border-red-800 text-red-200 p-4 rounded-lg text-center">
            {error}
          </div>
        )}

        <SummaryDashboard positions={positions} activities={activities} />

        <PositionsTable 
          positions={positions} 
          address={address}
          onCopyForAI={(d) => handleCopyForAI(d, 'positions')}
          onDownloadCSV={downloadCSV}
          copyFeedback={copyFeedback}
        />

        <ActivityTable 
          activities={activities}
          address={address}
          onCopyForAI={(d) => handleCopyForAI(d, 'activity')}
          onDownloadCSV={downloadCSV}
          copyFeedback={copyFeedback}
        />

        {!loading && positions.length === 0 && activities.length === 0 && !error && address && (
          <div className="text-center text-gray-500 py-12">No positions or history found.</div>
        )}
      </main>

      <footer className="mt-12 text-center text-gray-500 pb-8">
        <a href="https://github.com/dorukanc" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.665-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.185 1.065 1.8 2.79 1.29 3.495.99.105-.765.42-1.29.765-1.59-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405 1.02 0 2.04.135 3 .405 2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span>Built by dorukanc</span>
        </a>
      </footer>
    </div>
  );
}