'use client';

import React, { useEffect, useState } from 'react';
import { BrassEmblem } from './BrassEmblem';

// Synthesizes a 1.2s warm Solfeggio (528Hz) chime WAV file in memory and returns a Data URI
function createChimeWavDataUri(): string {
  try {
    const sampleRate = 22050;
    const duration = 1.2;
    const numSamples = Math.floor(sampleRate * duration);
    const buffer = new Uint8Array(44 + numSamples * 2);
    const view = new DataView(buffer.buffer);

    const writeString = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    // Synthesize 528Hz Solfeggio warm tone + 1056Hz harmonic with silky exponential decay
    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 3.8);
      const sample = (Math.sin(2 * Math.PI * 528 * t) * 0.75 + Math.sin(2 * Math.PI * 1056 * t) * 0.25) * env;
      const intSample = Math.max(-32768, Math.min(32767, Math.floor(sample * 16384)));
      view.setInt16(44 + i * 2, intSample, true);
    }

    let binary = '';
    const bytes = new Uint8Array(buffer.buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return 'data:audio/wav;base64,' + btoa(binary);
  } catch (e) {
    return '';
  }
}

// Web Audio API secondary synthesizer
function playWebAudioChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.4);
  } catch (e) {
    // Ignore
  }
}

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [showEmblem, setShowEmblem] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // AUTOMATIC PLAYBACK ON MOUNT: Trigger both HTML5 Audio WAV URI & Web Audio API automatically!
    const wavUri = createChimeWavDataUri();
    if (wavUri) {
      const audio = new Audio(wavUri);
      audio.volume = 0.5;
      audio.play().catch(() => {
        // Fallback if browser requires interaction
      });
    }
    playWebAudioChime();

    // 1. Show signature emblem shortly after name appears
    const emblemTimer = setTimeout(() => {
      setShowEmblem(true);
    }, 280);

    // 2. Smoothly fade out screen at 1.6s
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setLoading(false);
      }, 700);
    }, 1600);

    return () => {
      clearTimeout(emblemTimer);
      clearTimeout(fadeTimer);
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#0c0b09] text-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        fadeOut ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Pure Minimalist Center Content */}
      <div className="flex flex-col items-center justify-center text-center px-6">

        {/* Store Name - AURELIA */}
        <h1
          className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.45em] text-white transition-all duration-1000 ease-out select-none"
          style={{ letterSpacing: '0.45em' }}
        >
          AURELIA
        </h1>

        {/* Signature Emblem Animation (Line + Dot) */}
        <div
          className={`mt-6 transition-all duration-1000 ease-out ${
            showEmblem ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <BrassEmblem lineWidth="w-20 sm:w-32" dotSize="w-2 h-2" />
        </div>

      </div>
    </div>
  );
}
