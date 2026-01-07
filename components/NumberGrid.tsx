
import React, { useMemo, useCallback } from 'react';
import { RaffleNumber } from '../types';

interface NumberGridProps {
  numbers: RaffleNumber[];
  selectedIds: string[];
  onSelect: (id: string) => void;
  isLocked: boolean;
}

const NumberGrid: React.FC<NumberGridProps> = ({ numbers, selectedIds, onSelect, isLocked }) => {
  const handleNumberClick = useCallback((id: string, isAvailable: boolean, isCurrentlySelected: boolean) => {
    if (!isLocked && (isAvailable || isCurrentlySelected)) {
      onSelect(id);
    }
  }, [isLocked, onSelect]);

  const renderedNumbers = useMemo(() => {
    return numbers.map((num) => {
      const isSelected = selectedIds.includes(num.id);
      const isAvailable = num.status === 'available';
      const isSold = num.status === 'sold';
      const isReserved = num.status === 'reserved';
      const isDisabled = isLocked && isAvailable;

      // Otimizada para mobile com classes CSS customizadas
      let buttonClass = "number-button relative flex flex-col items-center justify-center text-xs sm:text-sm font-bold border-2 shadow-sm overflow-hidden transition-all";
      
      if (isSold) {
        buttonClass += " bg-red-500 border-red-600 text-white cursor-default";
      } else if (isReserved) {
        buttonClass += " bg-yellow-400 border-yellow-500 text-yellow-900 cursor-default";
      } else if (isSelected) {
        buttonClass += " bg-blue-600 border-blue-700 text-white selected";
      } else if (isDisabled) {
        buttonClass += " bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed";
      } else {
        buttonClass += " bg-white border-blue-50 text-blue-900 hover:border-blue-400 hover:bg-blue-50 active:bg-blue-100";
      }

      const firstName = num.participantName?.split(' ')[0] || "";
      const canInteract = !isLocked && (isAvailable || isSelected);

      return (
        <button
          key={num.id}
          onClick={() => handleNumberClick(num.id, isAvailable, isSelected)}
          disabled={!canInteract}
          className={buttonClass}
          title={num.participantName ? `Comprado por: ${num.participantName}` : `Número ${num.number}`}
          aria-label={`Número ${num.number}${isSold ? ' - Vendido' : isReserved ? ' - Reservado' : isSelected ? ' - Selecionado' : ' - Disponível'}`}
        >
          {isSold && firstName && (
            <span className="text-[8px] sm:text-[9px] uppercase font-black leading-none opacity-90 truncate max-w-full px-0.5">
              {firstName}
            </span>
          )}
          <span className={`${isSold && firstName ? "text-[10px] sm:text-xs opacity-70" : "text-sm sm:text-base"} font-mono`}>
            {num.number}
          </span>
          
          {/* Indicador visual para mobile quando vendido */}
          {isSold && (
            <div className="absolute inset-0 bg-red-600/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <span className="text-[8px] font-black uppercase tracking-tighter">✓</span>
            </div>
          )}
        </button>
      );
    });
  }, [numbers, selectedIds, isLocked, handleNumberClick]);

  return (
    <div 
      className="number-grid" 
      role="grid" 
      aria-label="Grid de números da rifa"
    >
      {renderedNumbers}
    </div>
  );
};

export default NumberGrid;
