import React from 'react';
import { PackageX, Tag, MapPin, CheckCircle2, Factory } from 'lucide-react';

export default function ResultsTable({ results, loading, error }) {
  if (loading && results.length === 0) {
    return (
      <div className="w-full bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-16 flex flex-col items-center justify-center min-h-[400px] shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/10 to-transparent" />
        <div className="relative z-10 w-12 h-12 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin mb-6 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
        <p className="text-cyan-400 font-medium tracking-wide animate-pulse">Initializing Data Stream...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full bg-red-950/40 backdrop-blur-md rounded-3xl border border-red-500/20 p-12 flex flex-col items-center justify-center text-center shadow-[0_0_30px_rgba(220,38,38,0.1)]">
        <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
          <PackageX className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-red-400 mb-2">Connection Fractured</h3>
        <p className="text-sm text-red-300/80 max-w-md">{error}</p>
      </div>
    );
  }

  if (results.length === 0 && !loading) {
    return (
      <div className="w-full bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/5 p-16 flex flex-col items-center justify-center text-center shadow-2xl relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.05),transparent)]" />
        <div className="relative z-10 w-20 h-20 bg-slate-800/80 border border-white/5 text-slate-500 rounded-3xl flex items-center justify-center mb-6 shadow-inner transform -rotate-6">
          <Factory className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-slate-200 mb-3 tracking-tight">Zero Assets Found</h3>
        <p className="text-slate-400 max-w-md leading-relaxed">
          The filters selected yielded no matching surplus inventory. Consider broadening your price range or category constraints.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden relative">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950/50 text-xs uppercase tracking-wider text-slate-400 font-bold border-b border-white/5">
              <th className="py-5 px-8 whitespace-nowrap">Asset Manifest</th>
              <th className="py-5 px-6 whitespace-nowrap">Classification</th>
              <th className="py-5 px-6 whitespace-nowrap">Status</th>
              <th className="py-5 px-6 whitespace-nowrap">Origin</th>
              <th className="py-5 px-8 whitespace-nowrap text-right">Valuation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {results.map((item, i) => (
              <tr 
                key={item.id} 
                className="group hover:bg-slate-800/50 transition-all duration-300 relative"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <td className="py-5 px-8">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-200 group-hover:text-cyan-300 transition-colors uppercase tracking-wide">{item.name}</span>
                    <span className="text-sm text-slate-500 mt-1 truncate max-w-sm group-hover:text-slate-400 transition-colors">{item.description}</span>
                  </div>
                </td>
                <td className="py-5 px-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold tracking-wide">
                    <Tag className="w-3.5 h-3.5" />
                    {item.category}
                  </span>
                </td>
                <td className="py-5 px-6">
                  <span className="inline-flex items-center gap-1.5 text-sm text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    {item.condition}
                  </span>
                </td>
                <td className="py-5 px-6">
                  <div className="flex items-center gap-1.5 text-sm text-slate-400 group-hover:text-slate-300 transition-colors bg-white/5 px-3 py-1 rounded-md border border-white/5 w-fit">
                    <MapPin className="w-4 h-4 text-slate-500 group-hover:text-slate-400" />
                    {item.location}
                  </div>
                </td>
                <td className="py-5 px-8 text-right">
                  <div className="flex flex-col items-end">
                    <span className="font-extrabold text-lg text-slate-200 whitespace-nowrap group-hover:text-white transform group-hover:scale-105 transition-all">
                      ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">USD</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
