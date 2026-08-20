'core-strict';
'use client';

import React from 'react';
import { SCRIPT_TEMPLATES, VOICE_PROFILES } from '@/lib/voices';
import { X, Sparkles, FileText, ArrowRight } from 'lucide-react';

interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (text: string, voiceId: string) => void;
}

export default function TemplatesModal({
  isOpen,
  onClose,
  onSelectTemplate,
}: TemplatesModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <FileText className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">Professional Script Templates</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Select a pre-built script designed for YouTube, marketing, regional greetings, and podcasts.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 max-h-[60vh]">
          {SCRIPT_TEMPLATES.map((tmpl, idx) => {
            const voice = VOICE_PROFILES.find(v => v.id === tmpl.voiceId);

            return (
              <div
                key={idx}
                onClick={() => {
                  onSelectTemplate(tmpl.text, tmpl.voiceId);
                  onClose();
                }}
                className="group p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/80 transition cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">
                      {tmpl.category}
                    </span>
                    {voice && (
                      <span className="text-[11px] text-cyan-400 font-medium">
                        Voice: {voice.name}
                      </span>
                    )}
                  </div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-cyan-300 transition">
                    {tmpl.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    &quot;{tmpl.text}&quot;
                  </p>
                </div>

                <button className="px-4 py-2 rounded-xl bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-200 text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap">
                  <span>Use Template</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-center">
          <span className="text-xs text-slate-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Click any template to instantly load it into the studio workspace.
          </span>
        </div>
      </div>
    </div>
  );
}
