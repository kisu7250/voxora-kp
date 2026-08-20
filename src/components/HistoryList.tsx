'core-strict';
'use client';

import React, { useState, useEffect } from 'react';
import { History, Trash2, Download, Play, Volume2, Sparkles, RefreshCw } from 'lucide-react';

export interface HistoryItem {
  id: number;
  title: string;
  text: string;
  voiceName: string;
  voiceId: string;
  language: string;
  accent: string;
  createdAt: string;
}

interface HistoryListProps {
  onSelectHistory: (item: HistoryItem) => void;
}

export default function HistoryList({ onSelectHistory }: HistoryListProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/audio');
      const data = await res.json();
      if (data.success) {
        setHistory(data.history);
      }
    } catch (err) {
      console.error('Failed to fetch history', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const deleteItem = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await fetch(`/api/audio?id=${id}`, { method: 'DELETE' });
      setHistory(history.filter(h => h.id !== id));
    } catch (err) {
      console.error('Failed to delete history item', err);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <History className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">Saved Audio History & Library</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              All your generated speech tracks are saved securely in your PostgreSQL database. Replay or download anytime.
            </p>
          </div>

          <button
            onClick={fetchHistory}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 text-xs border border-slate-700"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-slate-400">Loading saved history...</div>
        ) : history.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Sparkles className="w-12 h-12 mx-auto mb-3 text-cyan-400/40 animate-pulse" />
            <h3 className="text-white font-medium mb-1">No Saved Audio History</h3>
            <p className="text-sm">Generate your first text-to-speech audio in the Studio tab to see it here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectHistory(item)}
                className="group p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/80 transition cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm group-hover:text-cyan-300 transition">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                      &quot;{item.text}&quot;
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                        Voice: {item.voiceName}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectHistory(item);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-200 text-xs font-semibold transition flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play & Load</span>
                  </button>

                  <button
                    onClick={(e) => deleteItem(item.id, e)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 transition border border-slate-700"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
