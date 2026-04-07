import React, { useState } from 'react';
import { Search, Filter, DollarSign, Layers } from 'lucide-react';

const categories = ['Electronics', 'Machinery', 'Office', 'Warehouse'];

export default function SearchForm({ onSearch, loading }) {
  const [filters, setFilters] = useState({
    q: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <div className="relative group rounded-3xl overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 blur-xl opacity-50 transition-opacity duration-500 group-hover:opacity-75 -z-10" />
      
      {/* Card Container */}
      <div className="relative bg-slate-900/60 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Top Row: Search Input */}
          <div className="relative transform transition-all focus-within:scale-[1.01]">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-cyan-400" />
            </div>
            <input
              type="text"
              name="q"
              value={filters.q}
              onChange={handleChange}
              placeholder="Search assets by name or description..."
              className="block w-full pl-14 pr-6 py-4 bg-slate-950/50 border border-white/10 rounded-2xl text-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-inner"
            />
          </div>

          {/* Bottom Row: Filters & Button */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2 ml-1">
                <Layers className="w-4 h-4 text-slate-500" /> Category
              </label>
              <div className="relative">
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleChange}
                  className="block w-full px-4 py-3.5 bg-slate-950/50 border border-white/10 rounded-xl text-slate-300 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all appearance-none shadow-inner"
                >
                  <option value="" className="bg-slate-900">All Categories</option>
                  {categories.map(c => (
                    <option key={c} value={c} className="bg-slate-900">{c}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Filter className="h-4 w-4 text-slate-500" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2 ml-1">
                <DollarSign className="w-4 h-4 text-slate-500" /> Min Price
              </label>
              <input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleChange}
                placeholder="0"
                min="0"
                className="block w-full px-4 py-3.5 bg-slate-950/50 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-inner"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 flex items-center gap-2 ml-1">
                <DollarSign className="w-4 h-4 text-slate-500" /> Max Price
              </label>
              <input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleChange}
                placeholder="Any"
                min="0"
                className="block w-full px-4 py-3.5 bg-slate-950/50 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-inner"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Initialize Search
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Temporary component locally resolving missing sparkle icon if not exported normally
function Sparkles(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  );
}
