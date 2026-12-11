import React, { useState, useEffect } from 'react';

// MindGrid — Sky Blue Cognitive & Memory Power Suite (React Component)

const MEMORY_ITEMS_POOL = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Football', icon: '⚽' },
  { id: '3', name: 'Virat Kohli', icon: '🏏' },
  { id: '4', name: 'Moon', icon: '🌙' },
  { id: '5', name: 'Ferrari', icon: '🏎️' },
  { id: '6', name: 'Pencil', icon: '✏️' },
  { id: '7', name: 'Eiffel Tower', icon: '🗼' },
  { id: '8', name: 'Apple', icon: '🍏' },
  { id: '9', name: 'Rocket', icon: '🚀' },
  { id: '10', name: 'Guitar', icon: '🎸' }
];

function MindGridLogo() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center p-2 shadow-md">
      <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
        <rect x="12" y="12" width="22" height="22" rx="6" />
        <rect x="39" y="12" width="22" height="22" rx="6" opacity="0.75" />
        <rect x="66" y="12" width="22" height="22" rx="6" />
        <circle cx="50" cy="50" r="13" className="fill-amber-300" />
        <rect x="12" y="66" width="22" height="22" rx="6" />
        <rect x="66" y="66" width="22" height="22" rx="6" />
      </svg>
    </div>
  );
}

export default function MindGrid() {
  const [view, setView] = useState('home');
  const [theme, setTheme] = useState('light');
  const [brainScore, setBrainScore] = useState(180);
  const [streak, setStreak] = useState(2);

  return (
    <div className={`min-h-screen p-4 md:p-8 flex flex-col font-sans transition-colors ${
      theme === 'light' ? 'bg-gradient-to-br from-sky-50 via-sky-100 to-indigo-100 text-slate-800' : 'bg-slate-950 text-slate-100'
    }`}>
      <header className="flex justify-between items-center py-4 px-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-3xl border border-sky-200 dark:border-slate-800 mb-8 shadow-md">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('home')}>
          <MindGridLogo />
          <div>
            <h1 className="text-xl font-black bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">MindGrid</h1>
            <p className="text-xs text-sky-600 font-bold uppercase tracking-wider">Cognitive Suite</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4 text-sm bg-sky-50 dark:bg-slate-950 px-4 py-2 rounded-xl border border-sky-200 dark:border-slate-800 font-extrabold">
            <div>Brain Power: <strong className="text-sky-600 dark:text-sky-400">{brainScore} pts</strong></div>
            <div>Streak: <strong className="text-amber-500">🔥 {streak}</strong></div>
          </div>
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="p-2 bg-white dark:bg-slate-800 rounded-xl border border-sky-200 dark:border-slate-700 shadow-sm">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full">
        {view === 'home' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div onClick={() => setView('colortune')} className="bg-white/95 dark:bg-slate-900 border border-pink-300 dark:border-pink-500/40 p-6 rounded-3xl cursor-pointer hover:scale-105 transition-all shadow-lg">
              <span className="text-3xl mb-4 block">🎨</span>
              <h3 className="text-lg font-extrabold text-pink-600 dark:text-pink-300">Color Tune Sequence</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Observe musical glowing color pads & repeat the melody.</p>
            </div>

            <div onClick={() => setView('observation')} className="bg-white/95 dark:bg-slate-900 border border-sky-300 dark:border-sky-500/40 p-6 rounded-3xl cursor-pointer hover:scale-105 transition-all shadow-lg">
              <span className="text-3xl mb-4 block">👁️</span>
              <h3 className="text-lg font-extrabold text-sky-600 dark:text-sky-300">15-Sec Item Recall</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Memorize items (Pizza, Virat Kohli, Moon, Football) in 15 seconds without category clutter!</p>
            </div>

            <div onClick={() => setView('cardmatch')} className="bg-white/95 dark:bg-slate-900 border border-emerald-300 dark:border-emerald-500/40 p-6 rounded-3xl cursor-pointer hover:scale-105 transition-all shadow-lg">
              <span className="text-3xl mb-4 block">🎴</span>
              <h3 className="text-lg font-extrabold text-emerald-600 dark:text-emerald-300">Match Matrix (8x8)</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">Flip card pairs on expanding grid layouts up to 8x8.</p>
            </div>
          </div>
        )}

        {view !== 'home' && (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-black uppercase text-sky-600">{view} Module Active</h2>
            <p className="text-xs text-slate-500">Interactive gameplay running in MindGrid.html</p>
            <button onClick={() => setView('home')} className="px-6 py-2 bg-sky-600 text-white text-xs font-bold rounded-xl shadow-md">Back to Hub</button>
          </div>
        )}
      </main>
    </div>
  );
}
