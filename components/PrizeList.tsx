
import React from 'react';
import { Prize } from '../types';

interface PrizeListProps {
  prizes: Prize[];
  isLocked: boolean;
}

const PrizeList: React.FC<PrizeListProps> = ({ prizes, isLocked }) => {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
        Prêmios do Sorteio
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prizes.map((prize) => (
          <div 
            key={prize.position} 
            className={`p-4 border rounded-xl flex items-center gap-4 transition-all ${isLocked ? 'bg-gray-50 border-gray-200' : 'hover:border-blue-300 bg-white border-gray-100 shadow-sm'}`}
          >
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
              <span className="text-blue-700 font-bold">{prize.position}º</span>
            </div>
            <div>
              <p className="text-gray-900 font-semibold leading-tight">{prize.description}</p>
              <p className="text-gray-400 text-xs uppercase font-medium mt-0.5">Sorteio {prize.position}º Prêmio</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PrizeList;
