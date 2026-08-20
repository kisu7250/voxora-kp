'core-strict';
'use client';

import React, { useState } from 'react';
import StudioWorkspace from '@/components/StudioWorkspace';
import DialogueStudio from '@/components/DialogueStudio';
import HistoryList from '@/components/HistoryList';
import { VOICE_PROFILES, VoiceProfile } from '@/lib/voices';
import { Mic, Volume2, Users, History, Sparkles, Play, Pause, Check, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'studio' | 'voices' | 'dialogue' | 'history'>('studio');
  const [previewingId, setPreviewingId] = useState<string | null>(null);

  // Selected history item to load into studio
  const [historyLoadText, setHistoryLoadText] = useState<string | undefined>();
  const [historyLoadVoiceId, setHistoryLoadVoiceId] = useState<string | undefined>();

  const previewVoice = (voice: VoiceProfile) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (previewingId === voice.id) {
        setPreviewingId(null);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(voice.sampleText);
      utterance.lang = voice.language;
      utterance.pitch = voice.pitchDefault;
      utterance.rate = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const matched = voices.find(v => v.lang.toLowerCase().includes(voice.language.slice(0, 2).toLowerCase()));
      if (matched) utterance.voice = matched;

      utterance.onstart = () => setPreviewingId(voice.id);
      utterance.onend = () => setPreviewingId(null);
      utterance.onerror = () => setPreviewingId(null);

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950 font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <Volume2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-white font-black text-lg tracking-tight">Voxora AI Pro</h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold uppercase tracking-wider">
                Unlimited TTS
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Natural Indian, US, UK, Hindi & Gujarati Voice Studio</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('studio')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'studio'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Studio Generator</span>
          </button>

          <button
            onClick={() => setActiveTab('voices')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'voices'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Voice Gallery</span>
          </button>

          <button
            onClick={() => setActiveTab('dialogue')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'dialogue'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Dialogue & Podcast</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Saved History</span>
          </button>
        </nav>

        {/* Status Badge */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Free & Unlimited</span>
          </div>
        </div>
      </header>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-900 border-b border-slate-800 p-2">
        <button
          onClick={() => setActiveTab('studio')}
          className={`p-2 rounded-xl text-xs flex flex-col items-center gap-1 ${activeTab === 'studio' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}
        >
          <Mic className="w-5 h-5" />
          <span>Studio</span>
        </button>
        <button
          onClick={() => setActiveTab('voices')}
          className={`p-2 rounded-xl text-xs flex flex-col items-center gap-1 ${activeTab === 'voices' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}
        >
          <Sparkles className="w-5 h-5" />
          <span>Voices</span>
        </button>
        <button
          onClick={() => setActiveTab('dialogue')}
          className={`p-2 rounded-xl text-xs flex flex-col items-center gap-1 ${activeTab === 'dialogue' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}
        >
          <Users className="w-5 h-5" />
          <span>Dialogue</span>
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`p-2 rounded-xl text-xs flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}
        >
          <History className="w-5 h-5" />
          <span>History</span>
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
        {activeTab === 'studio' && (
          <StudioWorkspace
            key={historyLoadText ? historyLoadText.slice(0, 10) : 'default'}
            initialText={historyLoadText}
            initialVoiceId={historyLoadVoiceId}
          />
        )}

        {activeTab === 'voices' && (
          <div className="space-y-6 max-w-5xl mx-auto">
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
              <div className="mb-6 pb-6 border-b border-slate-800">
                <h2 className="text-xl font-bold text-white">Voice Gallery & Character Profiles</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Explore our curated collection of Indian English, American, British, Hindi, and Gujarati male and female natural voices.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {VOICE_PROFILES.map((voice) => {
                  const isPreviewing = previewingId === voice.id;

                  return (
                    <div
                      key={voice.id}
                      className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${voice.avatarBg} flex items-center justify-center text-white font-bold text-lg shadow`}>
                              {voice.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="text-white font-semibold text-sm">{voice.name}</h4>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                                  {voice.accent}
                                </span>
                                <span className="text-[11px] uppercase text-cyan-400 font-medium">
                                  {voice.gender}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => previewVoice(voice)}
                            className={`p-2.5 rounded-xl border transition flex items-center gap-1.5 text-xs font-medium ${
                              isPreviewing
                                ? 'bg-cyan-500 text-slate-950 border-cyan-400 animate-pulse'
                                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                          >
                            {isPreviewing ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                            <span>{isPreviewing ? 'Playing' : 'Preview'}</span>
                          </button>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed mb-4">
                          {voice.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                        <span className="text-[11px] text-cyan-400 font-medium">
                          ✨ {voice.tag}
                        </span>
                        <button
                          onClick={() => {
                            setHistoryLoadVoiceId(voice.id);
                            setHistoryLoadText(voice.sampleText);
                            setActiveTab('studio');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 text-xs font-semibold transition border border-cyan-500/20"
                        >
                          Use in Studio →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dialogue' && <DialogueStudio />}

        {activeTab === 'history' && (
          <HistoryList
            onSelectHistory={(item) => {
              setHistoryLoadText(item.text);
              setHistoryLoadVoiceId(item.voiceId);
              setActiveTab('studio');
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 px-4 text-center text-xs text-slate-500">
        <p>© 2026 Voxora AI Studio. Professional Text to Speech with Indian, US & Global Voices. Unlimited & Free.</p>
      </footer>
    </div>
  );
}
