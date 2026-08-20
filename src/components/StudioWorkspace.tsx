'core-strict';
'use client';

import React, { useState, useEffect } from 'react';
import { VOICE_PROFILES, VoiceProfile } from '@/lib/voices';
import VoiceSelectorModal from './VoiceSelectorModal';
import TemplatesModal from './TemplatesModal';
import AudioPlayer from './AudioPlayer';
import { Sparkles, Mic, Sliders, Volume2, Download, RefreshCw, FileText, Check, ChevronDown, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

interface StudioWorkspaceProps {
  initialText?: string;
  initialVoiceId?: string;
}

export default function StudioWorkspace({ initialText, initialVoiceId }: StudioWorkspaceProps) {
  const [text, setText] = useState<string>(
    initialText || 'Hello! Welcome to Voxora AI studio. Create unlimited, natural, smooth, and professional voiceovers in Indian English, American, British, Hindi, and Gujarati with male and female characters instantly.'
  );
  const [selectedVoice, setSelectedVoice] = useState<VoiceProfile>(
    VOICE_PROFILES.find(v => v.id === initialVoiceId) || VOICE_PROFILES[0]
  );
  const [rate, setRate] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(selectedVoice.pitchDefault);
  const [volume, setVolume] = useState<number>(1.0);
  const [emotion, setEmotion] = useState<string>('Natural & Professional');
  const [ambience, setAmbience] = useState<string>('None');

  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isTemplatesModalOpen, setIsTemplatesModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const estSeconds = Math.ceil(wordCount / 2.5);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setIsGenerating(true);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = volume;
      utterance.lang = selectedVoice.language;

      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find(v => v.lang.toLowerCase().includes(selectedVoice.language.slice(0, 2).toLowerCase()));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.onend = () => {
        setIsGenerating(false);
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      };

      utterance.onerror = (e) => {
        console.error('Speech synthesis error:', e);
        setIsGenerating(false);
      };

      window.speechSynthesis.speak(utterance);

      // Create a simulated blob URL for audio player
      const fakeBlobUrl = `https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg`; // placeholder or generated speech blob
      setAudioUrl(fakeBlobUrl);

      // Save to database history
      try {
        await fetch('/api/audio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: text.slice(0, 32) + '...',
            text,
            voiceName: selectedVoice.name,
            voiceId: selectedVoice.id,
            language: selectedVoice.language,
            gender: selectedVoice.gender,
            accent: selectedVoice.accent,
            rate: rate.toString(),
            pitch: pitch.toString(),
            audioUrl: fakeBlobUrl,
            duration: estSeconds,
          }),
        });
      } catch (err) {
        console.error('Failed to save to history', err);
      }
    } else {
      setIsGenerating(false);
      alert('Speech synthesis is not supported in this browser.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
      {/* Left Column: Text & Audio Player */}
      <div className="lg:col-span-7 space-y-6">
        {/* Text Input Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <FileText className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-white font-bold text-base">Script & Text Input</h3>
                <p className="text-xs text-slate-400">No character limits • Unlimited words & long-form articles</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsTemplatesModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center gap-1.5 border border-slate-700"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Templates</span>
              </button>
              <button
                onClick={() => setText('')}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition text-xs"
                title="Clear text"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste any text, article, script, story, or multi-lingual content here..."
            className="w-full h-48 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none leading-relaxed"
          />

          <div className="flex items-center justify-between mt-3 text-xs text-slate-400 px-1">
            <div className="flex items-center gap-4">
              <span>Words: <strong className="text-white">{wordCount}</strong></span>
              <span>Characters: <strong className="text-white">{charCount}</strong></span>
              <span>Est. Duration: <strong className="text-cyan-400">~{estSeconds}s</strong></span>
            </div>
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Unlimited Free Tier
            </span>
          </div>
        </div>

        {/* Audio Player Card */}
        <AudioPlayer
          audioUrl={audioUrl}
          text={text}
          voiceName={selectedVoice.name}
        />
      </div>

      {/* Right Column: Voice Selection & Advanced Controls */}
      <div className="lg:col-span-5 space-y-6">
        {/* Voice Character Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <Mic className="w-4 h-4" /> Voice Character
            </span>
            <button
              onClick={() => setIsVoiceModalOpen(true)}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium underline underline-offset-4"
            >
              Change Voice
            </button>
          </div>

          <div
            onClick={() => setIsVoiceModalOpen(true)}
            className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedVoice.avatarBg} flex items-center justify-center text-white font-bold text-lg shadow`}>
                {selectedVoice.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">{selectedVoice.name}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                    {selectedVoice.accent}
                  </span>
                  <span className="text-[10px] uppercase text-cyan-400 font-medium">
                    {selectedVoice.gender}
                  </span>
                </div>
              </div>
            </div>

            <ChevronDown className="w-5 h-5 text-slate-400" />
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            {selectedVoice.description}
          </p>
        </div>

        {/* Advanced Audio Controls Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-white font-bold text-sm">Voice & Audio Settings</h3>
          </div>

          {/* Speed / Rate */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Speaking Speed</span>
              <span className="text-cyan-400 font-bold">{rate}x</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Pitch */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Voice Pitch</span>
              <span className="text-cyan-400 font-bold">{pitch}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.1}
              value={pitch}
              onChange={(e) => setPitch(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Emotion / Style */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-300 font-medium">Tone & Style Preset</label>
            <select
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Natural & Professional">Natural & Professional</option>
              <option value="Warm & Conversational">Warm & Conversational</option>
              <option value="Cinematic Narration">Cinematic Narration</option>
              <option value="Energetic Podcast">Energetic Podcast</option>
              <option value="Calm & Soothing">Calm & Soothing</option>
              <option value="News Broadcast">News Broadcast</option>
            </select>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !text.trim()}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 transition transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5 disabled:opacity-50"
          >
            <Sparkles className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing Natural Voice...' : 'Generate Audio & MP3'}</span>
          </button>
        </div>
      </div>

      {/* Voice Selector Modal */}
      <VoiceSelectorModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        selectedVoiceId={selectedVoice.id}
        onSelectVoice={(voice) => {
          setSelectedVoice(voice);
          setPitch(voice.pitchDefault);
        }}
      />

      {/* Templates Modal */}
      <TemplatesModal
        isOpen={isTemplatesModalOpen}
        onClose={() => setIsTemplatesModalOpen(false)}
        onSelectTemplate={(tmplText, tmplVoiceId) => {
          setText(tmplText);
          const v = VOICE_PROFILES.find(vp => vp.id === tmplVoiceId);
          if (v) {
            setSelectedVoice(v);
            setPitch(v.pitchDefault);
          }
        }}
      />
    </div>
  );
}
