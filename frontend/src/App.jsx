import React, { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import ResultsTable from './components/ResultsTable';
import { searchInventory } from './services/api';
import { PackageSearch, Sparkles } from 'lucide-react';

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData({});
  }, []);

  const fetchData = async (filters) => {
    setLoading(true);
    setError(null);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      
      const response = await searchInventory(params);
      if (response.success) {
        setResults(response.data);
      }
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (filters) => {
    fetchData(filters);
  };

  return (
    <div className="min-h-screen pb-24 selection:bg-cyan-500/30 font-sans">
      
      {/* Header (Glassmorphic) */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-slate-950/60 border-b border-white/5 shadow-2xl shadow-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/25">
              <PackageSearch className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400 tracking-tight">
              Zeerostock
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/5 text-sm font-medium text-cyan-300 shadow-inner">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            {results.length} {results.length === 1 ? 'Asset' : 'Assets'} Available
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-16">
        <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-sm">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Premium</span> Surplus.
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
              Instantly search across top-tier suppliers for industrial and electronic inventory with real-time analytics.
            </p>
          </div>
        </div>

        <SearchForm onSearch={handleSearch} loading={loading} />
        
        <div className="mt-8">
          <ResultsTable results={results} loading={loading} error={error} />
        </div>
      </main>
    </div>
  );
}

export default App;
