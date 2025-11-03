import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Stream, QueueItem } from './types';
import { STREAMS } from './constants';
import Header from './components/Header';
import PlayerControls from './components/PlayerControls';
import StreamSelector from './components/StreamSelector';
import RequestSidebar from './components/RequestSidebar';

const App: React.FC = () => {
  const [currentStream, setCurrentStream] = useState<Stream | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playerStatus, setPlayerStatus] = useState<string>('Parado');
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [volume, setVolume] = useState<number>(1);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Select the first stream by default on initial load
    if (STREAMS.length > 0) {
      handleSelectStream(STREAMS[0]);
    }
    if (audioRef.current) {
        audioRef.current.volume = volume;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
  }, [theme]);
  
  const handleSelectStream = useCallback((stream: Stream) => {
    setCurrentStream(stream);
    if (audioRef.current) {
      audioRef.current.src = stream.url;
      // FIX: The 'type' property does not exist on HTMLAudioElement. The browser infers the media type from the URL.
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Error playing new stream:", e));
      }
    }
    setPlayerStatus(`Pronto para reproduzir`);
  }, [isPlaying]);

  const handlePlay = async () => {
    if (!currentStream && STREAMS.length > 0) {
      handleSelectStream(STREAMS[0]);
    }
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setPlayerStatus(`Ao vivo`);
      } catch (e) {
        setPlayerStatus('Erro ao tocar');
        console.error("Error playing audio:", e);
      }
    }
  };

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      setPlayerStatus('Pausado');
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = '';
    }
    setIsPlaying(false);
    setCurrentStream(null);
    setPlayerStatus('Parado');
  };
  
  const handleAddToQueue = (item: Omit<QueueItem, 'when'>) => {
    const newItem: QueueItem = { ...item, when: new Date().toLocaleString('pt-BR') };
    setQueue(prevQueue => [newItem, ...prevQueue]);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const onPlaying = () => {
      setIsPlaying(true);
      setPlayerStatus('Ao vivo');
    };
    const onPause = () => setIsPlaying(false);
    const onError = () => setPlayerStatus('Erro de stream');

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
    };
  }, []);


  return (
    <div className="container max-w-6xl mx-auto p-4 md:p-8">
      <Header 
        theme={theme} 
        onToggleTheme={toggleTheme}
        className="animate-fade-in-up" 
      />

      <main className="mt-6">
        <div className="bg-white/40 dark:bg-gradient-to-b from-slate-900/40 to-slate-900/20 rounded-2xl p-4 md:p-6 shadow-xl dark:shadow-2xl shadow-slate-300 dark:shadow-black/40 ring-1 ring-slate-200 dark:ring-white/5 animate-fade-in-up animation-delay-200">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,320px] gap-6">
            <div className="flex flex-col gap-6">
              <PlayerControls 
                currentStream={currentStream} 
                isPlaying={isPlaying} 
                playerStatus={playerStatus}
                onPlay={handlePlay} 
                onPause={handlePause} 
                onStop={handleStop}
                volume={volume}
                onVolumeChange={handleVolumeChange}
              />
              <StreamSelector 
                streams={STREAMS}
                currentStream={currentStream}
                onSelectStream={handleSelectStream}
              />
               <div className="mt-4 text-slate-500 dark:text-slate-500 text-xs">
                 Dica: use formatos suportados pelo navegador (HLS via .m3u8 funciona em players que o suportam; para compatibilidade, ofereça também um stream .mp3).
               </div>
            </div>
            
            <RequestSidebar queue={queue} onAddToQueue={handleAddToQueue} />
          </div>
        </div>
      </main>

      <audio ref={audioRef} id="player" crossOrigin="anonymous"></audio>

      <footer className="mt-5 text-center text-slate-500 dark:text-slate-500 text-xs animate-fade-in-up animation-delay-400">
        <div>Desenvolvido com ❤️ para a comunidade de webrádios.</div>
      </footer>
    </div>
  );
}

export default App;