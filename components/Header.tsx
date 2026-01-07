
import React from 'react';
import { RaffleConfig } from '../types';

interface HeaderProps {
  config: RaffleConfig;
}

const Header: React.FC<HeaderProps> = ({ config }) => {
  return (
    <header className="relative pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 lg:pb-20 text-center px-4 overflow-hidden">
      {/* Background decorativo otimizado */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full pointer-events-none">
        <div className="absolute top-0 left-1/4 w-48 sm:w-64 lg:w-72 h-48 sm:h-64 lg:h-72 bg-blue-400/10 rounded-full blur-[60px] sm:blur-[80px] lg:blur-[100px]"></div>
        <div className="absolute top-10 sm:top-16 lg:top-20 right-1/4 w-48 sm:w-64 lg:w-72 h-48 sm:h-64 lg:h-72 bg-sky-400/10 rounded-full blur-[60px] sm:blur-[80px] lg:blur-[100px]"></div>
      </div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Badge da campanha - mais compacto em mobile */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-blue-100 text-blue-700 px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-4 sm:mb-5 lg:mb-6 border border-blue-200 shadow-sm gpu-accelerated">
          <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-blue-500 rounded-full animate-pulse"></span>
          <span className="hidden sm:inline">Campanha</span>
          <span>Solidária</span>
        </div>
        
        {/* Título principal - responsivo */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 sm:mb-5 lg:mb-6 leading-[1.1] tracking-tight text-high-contrast px-2">
          {config.title}
        </h1>
        
        {/* Descrição - melhor legibilidade em mobile */}
        <p className="text-gray-600 text-sm sm:text-lg md:text-xl mb-8 sm:mb-10 lg:mb-12 max-w-2xl mx-auto leading-relaxed font-medium px-2">
          {config.description}
        </p>
        
        {/* Cards informativos - layout melhorado para mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-3xl mx-auto">
          {/* Valor por número */}
          <div className="bg-white/70 backdrop-blur-md p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border border-white shadow-xl shadow-blue-900/5 group hover:scale-105 transition-transform duration-300 col-span-1 sm:col-span-2 lg:col-span-1">
            <span className="block text-blue-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1 sm:mb-2 opacity-60">
              Valor por Número
            </span>
            <span className="text-2xl sm:text-3xl font-black text-gray-900 font-mono">
              R$ {config.price.toFixed(2).replace('.', ',')}
            </span>
          </div>
          
          {/* Total de números */}
          <div className="bg-blue-600 p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border border-blue-500 shadow-xl shadow-blue-200 group hover:scale-105 transition-transform duration-300 gpu-accelerated">
            <span className="block text-blue-100 text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1 sm:mb-2 opacity-80">
              Total de Números
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white font-mono">
              {config.totalNumbers}
            </span>
          </div>
          
          {/* Data do sorteio */}
          <div className="card p-4 sm:p-5 lg:p-6 group hover:scale-105 transition-transform duration-300">
            <span className="block text-blue-500 text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1 sm:mb-2 opacity-60">
              Previsão do Sorteio
            </span>
            <span className="text-lg sm:text-xl font-black text-gray-900 block leading-tight">
              {config.drawDate.split(' às ')[0]}
            </span>
            {config.drawDate.split(' às ')[1] && (
              <span className="text-xs font-bold text-gray-400 block">
                às {config.drawDate.split(' às ')[1]}
              </span>
            )}
          </div>
        </div>
        
        {/* Scroll indicator para mobile */}
        <div className="mt-8 sm:mt-12 lg:hidden animate-bounce">
          <svg 
            className="w-6 h-6 mx-auto text-blue-400 opacity-60" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="m19 14-7 7m0 0-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Header;
