
import React from 'react';
import { RaffleResult } from '../types';

interface ResultsSectionProps {
  results: RaffleResult;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ results }) => {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-blue-900 p-8 rounded-2xl shadow-xl text-white overflow-hidden relative border-4 border-yellow-500/30">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

      <div className="relative z-10 text-center mb-8">
        <h2 className="text-3xl font-black text-yellow-400 uppercase tracking-tighter mb-2">
          🏆 Ganhadores da Rifa
        </h2>
        <p className="text-blue-200 text-sm font-medium">Sorteio realizado em {results.drawDate}</p>
      </div>

      <div className="relative z-10 space-y-4">
        {results.winners.map((winner, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 hover:bg-white/15 transition group"
          >
            <div className="w-14 h-14 bg-yellow-400 text-gray-900 rounded-2xl flex items-center justify-center shrink-0 font-black text-xl shadow-lg rotate-3 group-hover:rotate-0 transition-transform">
              {winner.position}º
            </div>
            <div className="flex-1">
              <p className="text-yellow-400 text-xs font-black uppercase tracking-widest mb-1">{winner.description}</p>
              <p className="text-xl font-bold text-white leading-tight">
                {winner.winner?.name.split(' ')[0]} <span className="text-blue-300 font-normal opacity-75">({winner.winner?.name.split(' ')[1] || ""})</span>
              </p>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-xl text-center">
              <span className="block text-[10px] text-blue-200 font-bold uppercase">Nº Sorteado</span>
              <span className="text-lg font-black">{winner.winner?.number}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-white/10 text-center relative z-10">
        <h4 className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-3">Transparência</h4>
        <p className="text-blue-100/60 text-xs leading-relaxed max-w-xl mx-auto italic">
          O sorteio foi realizado automaticamente através de geração de números aleatórios transparente, processando todos os 200 números vendidos. A veracidade do sorteio é garantida pelo sistema de log interno não editável.
        </p>
      </div>
    </section>
  );
};

export default ResultsSection;
