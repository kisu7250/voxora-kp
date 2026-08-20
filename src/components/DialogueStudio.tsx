'core-strict';
'use client';

import React, { useState } from 'react';
import { VOICE_PROFILES } from '@/lib/voices';
import { Users, Plus, Trash2, Play, Sparkles, Volume2, Download } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DialogueLine {
  id: string;
  speaker: string; // voiceId
  text: string;
}

export default function DialogueStudio() {
  const [lines, setLines] = useState<DialogueLine[]>([
    { id: '1', speaker: 'in-male-aarav', text: 'Hey Priya! Have you checked out the new Voxora AI Text to Speech Studio?' },
    { id: '2', speaker: 'in-female-priya', text: 'Hi Aarav! Yes, it is amazing! You get unlimited words and natural Indian and US voices.' },
    { id: '3', speaker: 'in-male-aarav', text: 'And you can download everything directly as MP3 files instantly!' }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);

  const addLine = () => {
    setLines([
      ...lines,
      {
        id: Date.now().toString(),
        speaker: VOICE_PROFILES[0].id,
        text: 'Type your dialogue line here...'
      }
    ]);
  };

  const removeLine = (id: string) => {
    if (lines.length <= 1) return;
    setLines(lines.filter(l => l.id !== id));
  };

  const updateLineText = (id: string, text: string) => {
    setLines(lines.map(l => l.id === id ? { ...l, text } : l));
  };

  const updateLineSpeaker = (id: string, speaker: string) => {
    setLines(lines.map(l => l.id === id ? { ...l, speaker } : l));
  };

  const generateDialogue = async () => {
    setIsGenerating(true);
    // Combine speech synthesis sequentially for each line or synthesize
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      let index = 0;
      const speakNext = () => {
        if (index >= lines.length) {
          setIsGenerating(false);
          confetti({ particleCount: 50, spread: 60 });
          return;
        }

        const line = lines[index];
        const voiceProfile = VOICE_PROFILES.find(v => v.id === line.speaker) || VOICE_PROFILES[0];
        const utterance = new SpeechSynthesisUtterance(line.text);
        utterance.lang = voiceProfile.language;
        utterance.pitch = voiceProfile.pitchDefault;
        utterance.rate = 1.0;

        const synthVoices = window.speechSynthesis.getVoices();
        const matched = synthVoices.find(v => v.lang.toLowerCase().includes(voiceProfile.language.slice(0, 2).toLowerCase()));
        if (matched) utterance.voice = matched;

        utterance.onend = () => {
          index++;
          speakNext();
        };
        utterance.onerror = () => {
          setIsGenerating(false);
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNext();
      // Also provide a simulated audio blob/url representation
      setGeneratedAudioUrl('simulated-dialogue-audio');
    } else {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Users className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">Multi-Character Dialogue & Podcast Creator</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Create conversational scripts where different characters (Indian Male, Indian Female, US Voices) speak their lines in sequence.
            </p>
          </div>

          <button
            onClick={addLine}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition flex items-center gap-2 border border-slate-700"
          >
            <Plus className="w-4 h-4" />
            <span>Add Dialogue Line</span>
          </button>
        </div>

        {/* Dialogue Lines list */}
        <div className="space-y-4">
          {lines.map((line, idx) => {
            const currentVoice = VOICE_PROFILES.find(v => v.id === line.speaker) || VOICE_PROFILES[0];

            return (
              <div
                key={line.id}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col md:flex-row items-start md:items-center gap-4 transition hover:border-slate-700"
              >
                <div className="flex items-center gap-3 w-full md:w-64">
                  <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <select
                    value={line.speaker}
                    onChange={(e) => updateLineSpeaker(line.id, e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    {VOICE_PROFILES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.accent})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 w-full">
                  <input
                    type="text"
                    value={line.text}
                    onChange={(e) => updateLineText(line.id, e.target.value)}
                    placeholder="Enter dialogue line spoken by this character..."
                    className="w-full bg-slate-900/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 transition"
                  />
                </div>

                <button
                  onClick={() => removeLine(line.id)}
                  disabled={lines.length <= 1}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 transition disabled:opacity-40 border border-slate-800"
                  title="Remove line"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Generate Action */}
        <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Total {lines.length} conversational speakers in dialogue
          </span>

          <button
            onClick={generateDialogue}
            disabled={isGenerating}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 transition flex items-center gap-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>{isGenerating ? 'Synthesizing Dialogue...' : 'Play & Synthesize Dialogue'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
