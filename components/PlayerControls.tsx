import React from 'react';
import { Stream } from '../types';
import Equalizer from './Equalizer';
import { VolumeIcon } from './Icons';

interface PlayerControlsProps {
  currentStream: Stream | null;
  isPlaying: boolean;
  playerStatus: string;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({ currentStream, isPlaying, playerStatus, onPlay, onPause, onStop, volume, onVolumeChange }) => {
  const trackTitle = currentStream ? currentStream.name : 'Nenhuma transmissão';
  const trackMeta = currentStream && !isPlaying ? `${playerStatus} — ${currentStream.url}` : playerStatus;

  return (
    <div className="flex gap-4 items-center">
      <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e0e0e0_0%,#f0f0f0_30%,#d0d0d0_100%)] dark:bg-[radial-gradient(circle_at_35%_30%,#0c1220_0%,#0b1422_30%,#07101a_100%)] flex items-center justify-center relative overflow-hidden ring-2 ring-slate-300 dark:ring-slate-800">
        <img 
          src="https://picsum.photos/seed/webradio/200" 
          alt="Capa" 
          className={`w-3/4 h-3/4 object-cover rounded-full disc-spin ${!isPlaying ? 'animation-paused' : ''}`}
        />
      </div>
      <div className="min-w-0">
        <div className="font-bold text-slate-900 dark:text-white truncate" title={trackTitle}>{trackTitle}</div>
        <div className="text-xs text-slate-600 dark:text-slate-400 truncate" title={trackMeta}>{trackMeta}</div>
        
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <button onClick={onPlay} className="px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white dark:text-slate-900 font-bold hover:opacity-90 transition-opacity">Tocar</button>
          <button onClick={onPause} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-white/5 hover:bg-slate-300/70 dark:hover:bg-white/10 transition-colors">Pausar</button>
          <button onClick={onStop} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-white/5 hover:bg-slate-300/70 dark:hover:bg-white/10 transition-colors">Parar</button>
          
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <VolumeIcon />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-20 h-1 rounded-lg cursor-pointer accent-orange-500 bg-slate-300 dark:bg-slate-700 appearance-none"
              title={`Volume: ${Math.round(volume * 100)}%`}
            />
          </div>

          {isPlaying && <Equalizer />}
        </div>
      </div>
    </div>
  );
};

export default PlayerControls;