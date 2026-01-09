'use client';

interface SearchBarProps {
  address: string;
  setAddress: (addr: string) => void;
  onSearch: () => void;
  loading: boolean;
}

export default function SearchBar({ address, setAddress, onSearch, loading }: SearchBarProps) {
  return (
    <div className="flex gap-2 max-w-xl mx-auto">
      <input
        type="text"
        placeholder="Enter Wallet Address (0x...)"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
      />
      <button
        onClick={onSearch}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-medium transition-colors"
      >
        {loading ? 'Searching...' : 'Inspect'}
      </button>
    </div>
  );
}
