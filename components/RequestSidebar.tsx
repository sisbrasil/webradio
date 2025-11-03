import React, { useState } from 'react';
import { QueueItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { WhatsAppIcon } from './Icons';

interface RequestSidebarProps {
  queue: QueueItem[];
  onAddToQueue: (item: { name: string, song: string }) => void;
}

const RequestSidebar: React.FC<RequestSidebarProps> = ({ queue, onAddToQueue }) => {
  const [name, setName] = useState('');
  const [song, setSong] = useState('');

  const buildWhatsAppUrl = () => {
    const msg = encodeURIComponent(`${name ? name + ': ' : ''}${song} -- Pedido via site da rádio`);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!song.trim()) {
      alert('Digite o pedido de música antes de enviar.');
      e.preventDefault();
    }
  };
  
  const handlePreviewClick = () => {
    if (!song.trim()) {
      alert('Digite o pedido de música.');
      return;
    }
    onAddToQueue({ name: name.trim(), song: song.trim() });
    setSong('');
  };

  return (
    <aside className="bg-slate-100/50 dark:bg-gradient-to-b from-slate-800/20 to-slate-800/10 rounded-xl p-4 flex flex-col gap-4">
      {/* Auto DJ Section */}
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <div className="w-10 h-10 rounded-lg bg-slate-200 dark:bg-gradient-to-b from-slate-900 to-slate-800/50 grid place-items-center ring-1 ring-slate-300 dark:ring-white/5 text-xl">
            🎛️
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">Auto DJ</div>
            <div className="text-xs text-slate-600 dark:text-slate-400">Modo automático</div>
          </div>
        </div>
        <div>
          <label htmlFor="autodjToggle" className="text-xs text-slate-600 dark:text-slate-400 mb-1 block">Ativar</label>
          <select id="autodjToggle" className="w-full px-2 py-1 text-xs rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:ring-orange-500 focus:border-orange-500">
            <option value="on">Ligado</option>
            <option value="off">Desligado</option>
          </select>
        </div>
      </div>

      <hr className="border-slate-300 dark:border-slate-800/50" />

      {/* Request Form Section */}
      <div>
        <div className="space-y-3">
          <div>
            <label htmlFor="requestName" className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Seu nome (opcional)</label>
            <input 
              id="requestName" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: João" 
              className="w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-800 dark:text-white placeholder-slate-500 focus:ring-orange-500 focus:border-orange-500 transition-colors"
            />
          </div>
          <div>
            <label htmlFor="requestSong" className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Pedido de música</label>
            <textarea 
              id="requestSong" 
              value={song}
              onChange={(e) => setSong(e.target.value)}
              placeholder="Artista - Música ou mensagem" 
              rows={3}
              className="w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-800 dark:text-white placeholder-slate-500 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-vertical"
            ></textarea>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <a
            href={buildWhatsAppUrl()}
            onClick={handleWhatsAppClick}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-[#25D366] text-slate-900 font-bold hover:opacity-90 transition-opacity text-sm"
          >
            <WhatsAppIcon /> Enviar pedido
          </a>
          <button onClick={handlePreviewClick} className="px-3 py-2 rounded-md bg-slate-200 dark:bg-white/5 hover:bg-slate-300/70 dark:hover:bg-white/10 transition-colors text-sm">
            Enviar (preview)
          </button>
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-500">Ao clicar será aberto o WhatsApp com a mensagem pré-preenchida.</div>
      </div>
      
      <hr className="border-slate-300 dark:border-slate-800/50" />
      
      {/* Queue Section */}
      <div>
        <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">Fila de pedidos (local)</label>
        <div className="min-h-[60px] text-slate-600 dark:text-slate-400 text-sm p-2 rounded-lg bg-black/5 dark:bg-black/20 overflow-y-auto max-h-40">
          {queue.length === 0 ? (
            <div className="p-2">Nenhum pedido</div>
          ) : (
            <div className="space-y-2">
              {queue.map((item, index) => (
                <div key={index} className="p-2 bg-slate-200/50 dark:bg-slate-800/30 rounded">
                  <div className="font-bold text-slate-800 dark:text-white text-sm">{item.song}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-500">{item.name || 'Anônimo'} — {item.when}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default RequestSidebar;