
import React, { useState } from 'react';
import { AppState, NumberStatus, RaffleNumber } from '../types';

interface AdminPanelProps {
  appState: AppState;
  stats: {
    available: number;
    reserved: number;
    sold: number;
    totalRaised: number;
  };
  onUpdateStatus: (id: string, status: NumberStatus, name?: string, phone?: string) => void;
  onExecuteDraw: () => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ appState, stats, onUpdateStatus, onExecuteDraw, onClose }) => {
  const [filter, setFilter] = useState<NumberStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingNumber, setEditingNumber] = useState<RaffleNumber | null>(null);

  const filteredNumbers = appState.numbers.filter(n => {
    const matchesFilter = filter === 'all' || n.status === filter;
    const matchesSearch = n.number.includes(searchTerm) || (n.participantName?.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNumber) {
      onUpdateStatus(editingNumber.id, editingNumber.status, editingNumber.participantName, editingNumber.participantPhone);
      setEditingNumber(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-50 z-[200] flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gray-800 p-2 rounded-lg text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Painel Administrativo</h2>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Gestão da Rifa</p>
          </div>
        </div>
        <button onClick={onClose} className="bg-gray-200 hover:bg-gray-300 p-2 rounded-lg transition text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Disponíveis", value: stats.available, color: "text-green-600", bg: "bg-green-50" },
            { label: "Reservados", value: stats.reserved, color: "text-yellow-600", bg: "bg-yellow-50" },
            { label: "Vendidos", value: stats.sold, color: "text-red-600", bg: "bg-red-50" },
            { label: "Total Arrecadado", value: `R$ ${stats.totalRaised.toFixed(2).replace('.', ',')}`, color: "text-blue-600", bg: "bg-blue-50" }
          ].map((card, i) => (
            <div key={i} className={`${card.bg} p-4 rounded-2xl border flex flex-col justify-center`}>
              <span className="text-xs font-bold uppercase text-gray-400 mb-1">{card.label}</span>
              <span className={`text-xl font-black ${card.color}`}>{card.value}</span>
            </div>
          ))}
        </div>

        {/* Draw Controls */}
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md">
            <h3 className="text-lg font-bold text-gray-900 mb-1">Ações do Sorteio</h3>
            <p className="text-sm text-gray-500">
              {appState.results 
                ? "O sorteio já foi realizado e os resultados estão publicados." 
                : `Quando todos os 200 números estiverem "Vendidos", o botão de sorteio será liberado.`}
            </p>
          </div>
          <button 
            disabled={!!appState.results || stats.sold < appState.config.totalNumbers}
            onClick={onExecuteDraw}
            className={`px-8 py-3 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center gap-2 ${appState.results || stats.sold < appState.config.totalNumbers ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 text-white animate-pulse'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {appState.results ? "Sorteio Realizado" : "Executar Sorteio"}
          </button>
        </div>

        {/* Numbers Management Table */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {['all', 'available', 'reserved', 'sold'].map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(f as any)}
                  className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase transition ${filter === f ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {f === 'all' ? 'Todos' : f === 'available' ? 'Livres' : f === 'reserved' ? 'Res.' : 'Vend.'}
                </button>
              ))}
            </div>
            <input 
              type="text" 
              placeholder="Buscar por número ou nome..." 
              className="border p-2 rounded-lg text-sm w-full max-w-xs outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500 border-b">
                <tr>
                  <th className="px-6 py-4">Nº</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Participante</th>
                  <th className="px-6 py-4">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {filteredNumbers.map((num) => (
                  <tr key={num.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold text-gray-900">{num.number}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${
                        num.status === 'available' ? 'bg-green-100 text-green-700' :
                        num.status === 'reserved' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {num.status === 'available' ? 'Livre' : num.status === 'reserved' ? 'Reservado' : 'Vendido'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-700">{num.participantName || "-"}</div>
                      <div className="text-xs text-gray-400">{num.participantPhone || ""}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {num.status === 'reserved' && (
                          <button 
                            onClick={() => onUpdateStatus(num.id, 'sold')}
                            className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 transition"
                            title="Confirmar Pagamento"
                          >
                            ✓ Pago
                          </button>
                        )}
                        <button 
                          onClick={() => setEditingNumber(num)}
                          className="bg-blue-50 text-blue-600 p-2 rounded-lg hover:bg-blue-100 transition"
                          title="Editar Dados"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        {num.status !== 'available' && !appState.results && (
                          <button 
                            onClick={() => onUpdateStatus(num.id, 'available', '', '')}
                            className="bg-gray-100 text-gray-600 p-2 rounded-lg hover:bg-gray-200 transition"
                            title="Liberar Número"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Number Modal */}
      {editingNumber && (
        <div className="fixed inset-0 bg-black/50 z-[210] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <form onSubmit={handleSaveEdit} className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Editar Número {editingNumber.number}</h3>
                <button type="button" onClick={() => setEditingNumber(null)} className="text-gray-400 hover:text-gray-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
                  <select 
                    value={editingNumber.status}
                    onChange={(e) => setEditingNumber({...editingNumber, status: e.target.value as NumberStatus})}
                    className="w-full border p-3 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="available">🟢 Disponível</option>
                    <option value="reserved">🟡 Reservado</option>
                    <option value="sold">🔴 Vendido</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nome do Participante</label>
                  <input 
                    type="text" 
                    value={editingNumber.participantName || ''}
                    onChange={(e) => setEditingNumber({...editingNumber, participantName: e.target.value})}
                    placeholder="Nome completo"
                    className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">WhatsApp / Telefone</label>
                  <input 
                    type="tel" 
                    value={editingNumber.participantPhone || ''}
                    onChange={(e) => setEditingNumber({...editingNumber, participantPhone: e.target.value})}
                    placeholder="(00) 00000-0000"
                    className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button 
                  type="button" 
                  onClick={() => setEditingNumber(null)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
