import React, { useState, useEffect } from 'react';
import { RaffleConfig } from '../types';

interface PixModalProps {
  config: RaffleConfig;
  selectedCount: number;
  onClose: () => void;
  onConfirm: (name: string, phone: string) => void;
  isReservation: boolean;
}

const PixModal: React.FC<PixModalProps> = ({ config, selectedCount, onClose, onConfirm, isReservation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(!isReservation);
  const [copySuccess, setCopySuccess] = useState(false);

  const total = selectedCount * config.price;

  useEffect(() => {
    // Previne scroll do body quando modal está aberto
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (name.trim() && phone.trim()) {
      onConfirm(name.trim(), phone.trim());
      setSubmitted(true);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(config.pixKey);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      // Fallback para dispositivos que não suportam clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = config.pixKey;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      textArea.remove();
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-[100] p-0 sm:p-4 modal-backdrop"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden transition-all">
        {/* Header fixo para mobile */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 pb-4 z-10">
          <div className="flex justify-between items-start">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-responsive-sm">
              {submitted ? "Pagamento via PIX" : "Reservar Números"}
            </h3>
            <button 
              onClick={onClose} 
              className="text-gray-400 hover:text-gray-600 p-1 -m-1 touch-manipulation"
              aria-label="Fechar modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-4">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <p className="text-gray-600 text-sm leading-relaxed">
                Preencha seus dados para que possamos identificar seu pagamento e confirmar seus números.
              </p>
              
              {/* Nome */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nome Completo</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome completo"
                  className="w-full border-2 border-gray-200 p-3 sm:p-4 rounded-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-base"
                  autoComplete="name"
                />
              </div>
              
              {/* Telefone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp / Telefone</label>
                <input 
                  type="tel" 
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="w-full border-2 border-gray-200 p-3 sm:p-4 rounded-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-base"
                  autoComplete="tel"
                />
              </div>
              
              {/* Total */}
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex justify-between items-center">
                <span className="text-blue-900 font-bold text-sm sm:text-base">Total a pagar:</span>
                <span className="text-xl sm:text-2xl font-black text-blue-900 font-mono">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>
              
              {/* Botão de submit */}
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-blue-700 transition shadow-lg active:scale-[0.98] touch-manipulation"
                disabled={!name.trim() || !phone.trim()}
              >
                Gerar PIX e Reservar
              </button>
            </form>
          ) : (
            <div className="text-center space-y-6">
              {/* QR Code - otimizado para mobile */}
              <div className="bg-white p-3 sm:p-4 inline-block border-4 border-gray-50 rounded-2xl shadow-inner">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(config.pixKey)}`}
                  alt="QR Code PIX" 
                  className="w-32 h-32 sm:w-48 sm:h-48 gpu-accelerated"
                  loading="lazy"
                />
              </div>
              
              {/* Chave PIX */}
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Chave PIX ({config.pixKey.includes('@') ? 'E-mail' : 'Telefone'})
                </p>
                <div className="flex items-center justify-between bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-100 gap-3">
                  <span className="font-mono text-gray-800 font-bold text-sm sm:text-base break-all">
                    {config.pixKey}
                  </span>
                  <button 
                    onClick={copyToClipboard} 
                    className={`text-white px-3 py-2 rounded-lg transition-all shrink-0 font-bold text-sm touch-manipulation ${
                      copySuccess ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                    aria-label="Copiar chave PIX"
                  >
                    {copySuccess ? '✓' : 'Copiar'}
                  </button>
                </div>
              </div>

              {/* Valor total destacado */}
              <div className="bg-blue-600 text-white p-4 rounded-xl">
                <p className="text-blue-100 text-sm font-medium mb-1">Valor total</p>
                <p className="text-2xl sm:text-3xl font-black font-mono">
                  R$ {total.toFixed(2).replace('.', ',')}
                </p>
              </div>

              {/* Instruções */}
              <div className="text-left bg-green-50 p-4 rounded-xl border border-green-100 flex gap-3">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold">!</span>
                </div>
                <div>
                  <p className="text-green-900 text-sm font-bold mb-1">Instrução importante:</p>
                  <p className="text-green-800 text-sm leading-relaxed">
                    Após o pagamento, envie o comprovante para confirmação via WhatsApp para garantir seus números.
                  </p>
                </div>
              </div>

              {/* Botão de confirmação */}
              <button 
                onClick={onClose}
                className="w-full bg-gray-900 text-white py-4 sm:py-5 rounded-xl font-bold hover:bg-black transition shadow-lg active:scale-[0.98] touch-manipulation text-base"
              >
                Entendi, Já Paguei!
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PixModal;
