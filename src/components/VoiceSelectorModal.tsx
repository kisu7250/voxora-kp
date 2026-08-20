'core-strict';
'use client';

import React, { useState } from 'react';
import { VOICE_PROFILES, VoiceProfile } from '@/lib/voices';
import { X, Search, Play, Pause, Check, Mic, Sparkles } from 'lucide-react';

interface VoiceSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVoiceId: string;
  onSelectVoice: (voice: VoiceProfile) => void;
}

export default function VoiceSelectorModal({
  isOpen,
  onClose,
  selectedVoiceId,
  onSelectVoice,
}: VoiceSelectorModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [accentFilter, setAccentFilter] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [previewingId, setPreviewingId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredVoices = VOICE_PROFILES.filter((voice) => {
    const matchesSearch =
      voice.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      voice.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      voice.tag.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAccent = accentFilter === 'All' || voice.accent === accentFilter;
    const matchesGender = genderFilter === 'All' || voice.gender === genderFilter;

    return matchesSearch && matchesAccent && matchesGender;
  });

  const previewVoice = (voice: VoiceProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (previewingId === voice.id) {
        setPreviewingId(null);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(voice.sampleText);
      utterance.lang = voice.language;
      utterance.rate = 1.0;
      utterance.pitch = voice.pitchDefault;

      // Try matching browser voices
      const voices = window.speechSynthesis.getVoices();
      const matched = voices.find(v => v.lang.toLowerCase().includes(voice.language.slice(0, 2).toLowerCase()));
      if (matched) {
        utterance.voice = matched;
      }

      utterance.onstart = () => setPreviewingId(voice.id);
      utterance.onend = () => setPreviewingId(null);
      utterance.onerror = () => setPreviewingId(null);

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Mic className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">Select Voice Character</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Choose from natural Indian, US, UK, Hindi, Gujarati, and Global voices with male & female personas.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filters & Search */}
        <div className="p-4 border-b border-slate-800 bg-slate-950/20 flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search voices by name, accent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 transition"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <select
              value={accentFilter}
              onChange={(e) => setAccentFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500"
            >
              <option value="All">All Accents</option>
              <option value="Indian (IN)">Indian (IN)</option>
              <option value="American (US)">American (US)</option>
              <option value="British (UK)">British (UK)</option>
              <option value="Hindi (HI)">Hindi (HI)</option>
              <option value="Gujarati (GU)">Gujarati (GU)</option>
              <option value="Global / Multilingual">Global</option>
            </select>

            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500"
            >
              <option value="All">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        {/* Voices Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[55vh]">
          {filteredVoices.map((voice) => {
            const isSelected = selectedVoiceId === voice.id;
            const isPreviewing = previewingId === voice.id;

            return (
              <div
                key={voice.id}
                onClick={() => {
                  onSelectVoice(voice);
                  onClose();
                }}
                className={`group relative p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-cyan-950/20 border-cyan-500 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${voice.avatarBg} flex items-center justify-center text-white font-bold text-lg shadow-md`}
                      >
                        {voice.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-white font-semibold text-sm">{voice.name}</h4>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium">
                            {voice.accent}
                          </span>
                          <span className="text-[11px] uppercase tracking-wider text-cyan-400 font-medium">
                            {voice.gender}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={(e) => previewVoice(voice, e)}
                      className={`p-2.5 rounded-xl border transition flex items-center gap-1.5 text-xs font-medium ${
                        isPreviewing
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 animate-pulse'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                      title="Listen to voice sample"
                    >
                      {isPreviewing ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      <span>{isPreviewing ? 'Playing' : 'Preview'}</span>
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{voice.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-[11px] text-cyan-400/90 font-medium flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {voice.tag}
                  </span>
                  <span className="text-xs text-slate-500 group-hover:text-slate-300 transition font-medium">
                    {isSelected ? 'Selected' : 'Click to select →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Showing {filteredVoices.length} natural voices
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
