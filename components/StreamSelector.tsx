import React from 'react';
import { Stream } from '../types';

interface StreamSelectorProps {
  streams: Stream[];
  currentStream: Stream | null;
  onSelectStream: (stream: Stream) => void;
}

const StreamSelector: React.FC<StreamSelectorProps> = ({ streams, currentStream, onSelectStream }) => {
  return (
    <div>
      <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Streams internos</label>
      <div className="flex gap-2 flex-wrap">
        {streams.map((stream) => (
          <button
            key={stream.id}
            onClick={() => onSelectStream(stream)}
            className={`px-3 py-2 rounded-lg text-sm transition-all duration-200
              ${currentStream?.id === stream.id 
                ? 'bg-orange-500 text-white dark:bg-slate-700/80 dark:text-white ring-1 ring-orange-600 dark:ring-slate-600 shadow-lg shadow-black/30' 
                : 'bg-slate-200/60 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-slate-300/80 dark:hover:bg-slate-700/70'}`}
          >
            {stream.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StreamSelector;