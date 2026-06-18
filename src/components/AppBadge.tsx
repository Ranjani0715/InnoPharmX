import React from "react";

export function AppBadge() {
  return (
    <div className="w-full bg-transparent px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-start">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-md">
          {/* Placeholder SVG logo for AHS */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
            <circle cx="12" cy="12" r="10" fill="white" opacity="0.06" />
            <path d="M7 12c1.333-2 4-3 6-3s4.667 1 6 3" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
            <path d="M7 16c1.333-1.333 4-2 6-2s4.667.667 6 2" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
          </svg>
        </div>
        <div className="flex flex-col">
          <div className="text-sm font-semibold text-white">InnoPharmX</div>
          <div className="text-xs text-slate-400">Decision Intelligence</div>
        </div>
      </div>
    </div>
  );
}

export default AppBadge;
