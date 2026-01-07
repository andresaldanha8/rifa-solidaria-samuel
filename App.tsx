
import React, { useState } from 'react';

const App: React.FC = () => {
  const [selectedNumbers, setSelectedNumbers] = useState<string[]>([]);
  const [showPixModal, setShowPixModal] = useState(false);
  const [showUserForm, setShowUserForm] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [numbersState, setNumbersState] = useState<{[key: string]: 'available' | 'reserved' | 'sold'}>({});
  const [numbersData, setNumbersData] = useState<{[key: string]: {name: string, phone: string, status: string, timestamp?: number}}>({});
  const [toast, setToast] = useState<{show: boolean, message: string, type: 'success' | 'error'}>({show: false, message: '', type: 'success'});
  const [showDirectSaleModal, setShowDirectSaleModal] = useState(false);
  const [selectedDirectSaleNumbers, setSelectedDirectSaleNumbers] = useState<string[]>([]);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [showNumbersManagement, setShowNumbersManagement] = useState(false);
  const [editingNumber, setEditingNumber] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'reserved' | 'sold'>('all');
  const [showPassword, setShowPassword] = useState(false);
  const [showDrawResult, setShowDrawResult] = useState(false);
  const [drawResults, setDrawResults] = useState<{position: number, prize: string, number: string, winner: string}[]>([]);
  const [showSuspense, setShowSuspense] = useState(false);
  const [shufflingNumbers, setShufflingNumbers] = useState<string[]>([]);
  
  // Configuração direta sem imports
  const config = {
    title: "Rifa Solidária - Ajude o Samuel",
    description: "Participe desta rifa solidária e ajude o Samuel no seu tratamento. Sua contribuição faz a diferença!",
    price: 10.00,
    pixKey: "9399129-6303",
    pixName: "RAILANE DE SOUSA SANTIS"
  };
  
  const ADMIN_PASSWORD = "123456";
  
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 6000);
  };
  
  // Criar números da rifa
  const numbers = Array.from({ length: 200 }, (_, i) => {
    const num = (i + 1).toString().padStart(3, '0');
    return {
      id: num,
      number: num,
      status: numbersState[num] || 'available'
    };
  });

  // Lista de prêmios
  const prizes = [
    { position: 1, description: "Um par de brinco de ouro" },
    { position: 2, description: "Perfume importado pela aromas de grif" },
    { position: 3, description: "3 meses de consultoria presencial com a Personal Paula Macário na academia Rota 415" },
    { position: 4, description: "Um ano de academia pela Bomber Fitness" },
    { position: 5, description: "Surpresa especial" }
  ];

  const handleSelectNumber = (id: string) => {
    const number = numbers.find(n => n.id === id);
    if (!number || number.status !== 'available') {
      return; // Impede seleção de números vendidos ou reservados
    }
    
    setSelectedNumbers(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] flex flex-col">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/20 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-200/15 rounded-full blur-[80px]"></div>
      </div>

      <div className="relative z-0 flex-1">
        {/* Header */}
        <header className="bg-gradient-to-br from-blue-50 via-white to-blue-50/80 backdrop-blur-md border-b-2 border-blue-200 shadow-lg">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="text-center">
              <div className="mb-4">
                <h1 className="text-xl sm:text-2xl md:text-4xl font-black text-blue-900 mb-2 drop-shadow-sm">
                  ✨ {config.title} ✨
                </h1>
                <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-2xl shadow-lg inline-block mb-3">
                  <p className="font-bold text-lg">🙏 Ajude o Samuel no seu tratamento 🙏</p>
                </div>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-3">
                  <p className="text-blue-800 font-semibold text-sm mb-2">💳 Chave PIX para Doações:</p>
                  <p className="font-black text-lg text-blue-900">{config.pixKey}</p>
                  <p className="text-blue-700 text-sm font-medium">{config.pixName}</p>
                </div>
              </div>
              <p className="text-blue-600 font-medium text-sm sm:text-base leading-relaxed">
                Cada número adquirido é uma demonstração de amor e solidariedade. Sua participação contribui para uma causa nobre!
              </p>
              <p className="text-blue-500 text-lg font-black mt-2">
                💰 Valor por número: R$ {config.price.toFixed(2).replace('.', ',')}
              </p>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 pt-4 pb-24 space-y-6 sm:space-y-8">
          {/* Seção de Prêmios */}
          <section className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white">
            <h2 className="text-xl font-black text-blue-900 mb-6 text-center">
              🏆 Prêmios da Rifa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {prizes.map((prize) => (
                <div key={prize.position} className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl border border-amber-200 p-4 text-center hover:shadow-lg transition-all">
                  {/* Container da Imagem */}
                  <div className="relative mb-4 bg-white rounded-xl p-4 shadow-sm border">
                    <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                      <div className="text-center text-gray-500">
                        <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-xs font-medium">Foto do Prêmio</p>
                      </div>
                    </div>
                    {/* Badge da Posição */}
                    <div className="absolute -top-2 -left-2 w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                      {prize.position}º
                    </div>
                  </div>
                  {/* Descrição */}
                  <h3 className="font-bold text-gray-800 text-sm leading-tight">
                    {prize.description}
                  </h3>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-500 text-xs mt-6 bg-blue-50 p-3 rounded-xl">
              📅 Sorteio será realizado quando todos os números forem vendidos
            </p>
          </section>

          {/* Seção de Números */}
          <section className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white">
            <div className="mb-6">
              <h2 className="text-xl font-black text-blue-900 mb-2">
                Escolha sua Sorte
              </h2>
              <p className="text-blue-500/70 text-sm font-medium">
                Selecione um ou mais números abaixo.
              </p>
              
              {/* Legenda */}
              <div className="flex justify-center gap-4 mt-4">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 bg-green-100 border border-green-200 rounded"></span>
                  <span className="text-gray-600 font-medium">Disponível</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 bg-yellow-400 rounded"></span>
                  <span className="text-gray-600 font-medium">Reservado</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 bg-red-500 rounded"></span>
                  <span className="text-gray-600 font-medium">Vendido</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 bg-blue-600 rounded"></span>
                  <span className="text-gray-600 font-medium">Selecionado</span>
                </div>
              </div>
            </div>

            {/* Grid de Números */}
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 sm:gap-3 mb-6">
              {numbers.map((num) => {
                const isSelected = selectedNumbers.includes(num.id);
                const isAvailable = num.status === 'available';
                const isReserved = num.status === 'reserved';
                const isSold = num.status === 'sold';
                
                let buttonClasses = "aspect-square flex items-center justify-center text-xs sm:text-sm font-bold rounded-lg transition-all shadow-sm ";
                
                if (isSold) {
                  buttonClasses += "bg-red-500 text-white cursor-not-allowed opacity-80";
                } else if (isReserved) {
                  buttonClasses += "bg-yellow-400 text-yellow-900 cursor-not-allowed opacity-80";
                } else if (isSelected) {
                  buttonClasses += "bg-blue-600 text-white shadow-lg shadow-blue-200 border-2 border-blue-400 transform hover:scale-105 active:scale-95";
                } else {
                  buttonClasses += "bg-green-100 text-green-700 hover:bg-green-200 border border-green-200 hover:border-green-300 transform hover:scale-105 active:scale-95";
                }
                
                return (
                  <button
                    key={num.id}
                    onClick={() => handleSelectNumber(num.id)}
                    disabled={!isAvailable}
                    className={buttonClasses}
                    title={isSold ? 'Número vendido' : isReserved ? 'Número reservado' : 'Clique para selecionar'}
                  >
                    {num.number}
                  </button>
                );
              })}
            </div>

            {/* Resumo da Seleção */}
            {selectedNumbers.length > 0 && (
              <div className="p-6 bg-gradient-to-r from-blue-600 to-sky-600 rounded-2xl shadow-xl text-white animate-in slide-in-from-bottom-4 duration-300">
                <div className="text-center">
                  <p className="font-bold text-sm opacity-90">
                    {selectedNumbers.length} número{selectedNumbers.length > 1 ? 's' : ''} escolhido{selectedNumbers.length > 1 ? 's' : ''}
                  </p>
                  <p className="text-3xl font-black font-mono mt-2 mb-4">
                    Total: R$ {(selectedNumbers.length * config.price).toFixed(2).replace('.', ',')}
                  </p>
                  <div className="flex gap-2 justify-center">
                    <button 
                      onClick={() => setSelectedNumbers([])}
                      className="bg-white/20 text-white px-4 py-2 rounded-lg font-bold hover:bg-white/30 transition text-sm"
                    >
                      Limpar
                    </button>
                    <button 
                      onClick={() => setShowUserForm(true)}
                      className="bg-white text-blue-700 px-8 py-3 rounded-xl font-black hover:bg-blue-50 transition shadow-lg"
                    >
                      Fazer Reserva
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className="text-center pt-8">
            <p className="text-blue-900/40 text-xs font-medium max-w-lg mx-auto">
              Esta é uma iniciativa solidária. Todos os fundos são destinados diretamente ao Samuel.
            </p>
          </footer>
        </main>
      </div>

      {/* Botão Admin Flutuante */}
      <button 
        onClick={() => isAdmin ? setIsAdmin(false) : setShowAdminLogin(true)}
        className="fixed bottom-4 right-4 w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95 z-40 flex items-center justify-center"
        title={isAdmin ? "Sair do Admin" : "Área do Administrador"}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      </button>

      {/* Modal Formulário do Usuário */}
      {showUserForm && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 z-10">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-gray-900">
                  Identificação
                </h3>
                <button 
                  onClick={() => {
                    setShowUserForm(false);
                    setUserName('');
                    setUserPhone('');
                  }} 
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Para confirmar sua reserva dos números selecionados, precisamos de seus dados de contato.
              </p>
              
              {/* Números selecionados */}
              <div className="bg-blue-50 p-4 rounded-xl mb-6">
                <p className="text-blue-900 font-bold text-sm mb-2">Números selecionados:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedNumbers.map(num => (
                    <span key={num} className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                      {num}
                    </span>
                  ))}
                </div>
                <p className="text-blue-900 font-black text-lg mt-3">
                  Total: R$ {(selectedNumbers.length * config.price).toFixed(2).replace('.', ',')}
                </p>
              </div>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                if (userName.trim() && userPhone.trim()) {
                  setShowUserForm(false);
                  setShowPixModal(true);
                }
              }} className="space-y-4">
                {/* Nome */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Nome Completo *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full border-2 border-gray-200 p-3 rounded-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-base text-gray-900 placeholder:text-gray-500"
                    autoFocus
                  />
                </div>
                
                {/* Telefone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    WhatsApp / Telefone *
                  </label>
                  <input 
                    type="tel" 
                    required
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full border-2 border-gray-200 p-3 rounded-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-base text-gray-900 placeholder:text-gray-500"
                  />
                </div>
                
                {/* Botões */}
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => {
                      setShowUserForm(false);
                      setUserName('');
                      setUserPhone('');
                    }}
                    className="flex-1 text-gray-500 font-medium hover:text-gray-700 py-3"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    disabled={!userName.trim() || !userPhone.trim()}
                    className="flex-[2] bg-blue-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continuar para PIX
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Login Admin */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Painel Admin</h3>
            <p className="text-gray-600 text-sm mb-4">Digite a senha para acessar:</p>
            <div className="relative mb-4">
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha" 
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (adminPassword === ADMIN_PASSWORD) {
                      setIsAdmin(true);
                      setShowAdminLogin(false);
                      setAdminPassword('');
                      setShowPassword(false);
                    } else {
                      showToast('Senha incorreta! Tente novamente.', 'error');
                    }
                  }
                }}
                className="w-full border-2 border-gray-200 p-3 pr-12 rounded-lg outline-none focus:border-blue-500 text-gray-900 placeholder:text-gray-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464a11.087 11.087 0 01-1.617-.91M12 2.25c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21l-5.979-5.979" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  setShowAdminLogin(false);
                  setAdminPassword('');
                }}
                className="flex-1 text-gray-500 font-medium hover:text-gray-700"
              >
                Cancelar
              </button>
              <button 
                onClick={() => {
                  if (adminPassword === ADMIN_PASSWORD) {
                    setIsAdmin(true);
                    setShowAdminLogin(false);
                    setAdminPassword('');
                    setShowPassword(false);
                  } else {
                    showToast('Senha incorreta! Tente novamente.', 'error');
                  }
                }}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-blue-700"
              >
                Entrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Painel Admin */}
      {isAdmin && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Painel Administrativo</h2>
                <button 
                  onClick={() => setIsAdmin(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Estatísticas */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {numbers.filter(n => n.status === 'available').length}
                  </div>
                  <div className="text-sm text-green-600">Disponíveis</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {numbers.filter(n => n.status === 'reserved').length}
                  </div>
                  <div className="text-sm text-yellow-600">Reservados</div>
                </div>
                <div className="bg-red-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {numbers.filter(n => n.status === 'sold').length}
                  </div>
                  <div className="text-sm text-red-600">Vendidos</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    R$ {(numbers.filter(n => n.status === 'sold').length * config.price).toFixed(0)}
                  </div>
                  <div className="text-sm text-blue-600">Arrecadado</div>
                </div>
              </div>
              
              {/* Ações rápidas */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button 
                  onClick={() => setShowDirectSaleModal(true)}
                  className="bg-red-600 text-white p-4 rounded-lg font-bold hover:bg-red-700"
                >
                  Venda Direta
                </button>
                <button 
                  onClick={() => {
                    // Verificar se há números reservados
                    const reservedNumbers = Object.entries(numbersData)
                      .filter(([_, data]) => (data as {status: string}).status === 'reserved')
                      .map(([number]) => number);
                    
                    if (reservedNumbers.length === 0) {
                      showToast('📋 Não há números reservados para confirmar!', 'error');
                      return;
                    }
                    
                    // Confirmar todas as reservas como vendidas
                    const newState = {...numbersState};
                    const newData = {...numbersData};
                    
                    reservedNumbers.forEach(num => {
                      newState[num] = 'sold';
                      newData[num] = {
                        ...newData[num],
                        status: 'sold',
                        timestamp: Date.now()
                      };
                    });
                    
                    setNumbersState(newState);
                    setNumbersData(newData);
                    
                    showToast(`🎉 ${reservedNumbers.length} reserva${reservedNumbers.length > 1 ? 's' : ''} confirmada${reservedNumbers.length > 1 ? 's' : ''} como vendida${reservedNumbers.length > 1 ? 's' : ''}!`, 'success');
                  }}
                  className="bg-green-600 text-white p-4 rounded-lg font-bold hover:bg-green-700"
                >
                  Confirmar Reservas
                </button>
              </div>
              
              {/* Lista de números apenas reservados */}
              {Object.values(numbersData).some(data => (data as {status: string}).status === 'reserved') && (
                <div className="bg-yellow-50 p-4 rounded-lg mb-6 border border-yellow-200">
                  <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    Números Aguardando Pagamento
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(numbersData)
                      .filter(([_, data]) => (data as {status: string}).status === 'reserved')
                      .map(([number, data]) => {
                        const typedData = data as {name: string, phone: string, status: string, timestamp?: number};
                        return (
                          <div key={number} className="bg-white p-3 rounded-lg border border-yellow-200 flex justify-between items-center">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-black text-lg text-yellow-700">#{number}</span>
                                <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-bold">
                                  RESERVADO
                                </span>
                              </div>
                              <p className="text-sm font-medium text-gray-800">{typedData.name}</p>
                              <p className="text-xs text-gray-600">{typedData.phone}</p>
                            </div>
                            <button
                              onClick={() => {
                                // Confirmar reserva como venda
                                setNumbersState(prev => ({...prev, [number]: 'sold'}));
                                setNumbersData(prev => ({
                                  ...prev, 
                                  [number]: {
                                    ...prev[number],
                                    status: 'sold',
                                    timestamp: Date.now()
                                  }
                                }));
                                showToast(`🎉 Número ${number} confirmado como VENDIDO!`, 'success');
                              }}
                              className="bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors"
                            >
                              CONFIRMAR RESERVA
                            </button>
                          </div>
                        );
                      })
                    }
                  </div>
                </div>
              )}
              
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Ações do Sistema</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <button 
                    onClick={() => setShowNumbersManagement(true)}
                    className="bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition"
                  >
                    📋 Gerenciar Números
                  </button>
                  <button 
                    onClick={() => {
                      if (confirm('Resetar todos os números para disponíveis?')) {
                        setNumbersState({});
                        setNumbersData({});
                        showToast('Sistema resetado com sucesso!', 'success');
                      }
                    }}
                    className="bg-gray-600 text-white p-3 rounded-lg font-bold hover:bg-gray-700 transition"
                  >
                    🔄 Resetar Sistema
                  </button>
                  <button 
                    onClick={() => {
                      const soldNumbers = Object.entries(numbersData)
                        .filter(([_, data]) => (data as {status: string}).status === 'sold')
                        .map(([number]) => number);
                      
                      if (soldNumbers.length === 0) {
                        showToast('❌ Não há números vendidos para sortear!', 'error');
                        return;
                      }

                      if (soldNumbers.length < 200) {
                        // Simular sorteio com números disponíveis
                        const winners = [];
                        const availableNumbers = [...soldNumbers];
                        const results = [];
                        
                        for (let i = 0; i < Math.min(5, soldNumbers.length); i++) {
                          const randomIndex = Math.floor(Math.random() * availableNumbers.length);
                          const winnerNumber = availableNumbers.splice(randomIndex, 1)[0];
                          const winnerData = numbersData[winnerNumber];
                          
                          results.push({
                            position: i + 1,
                            prize: prizes[i].description,
                            number: winnerNumber,
                            winner: winnerData.name
                          });
                        }
                        
                        // Primeiro mostra o modal com suspense
                        setDrawResults(results);
                        setShowDrawResult(true);
                        setShowSuspense(true);
                        
                        // Inicializar números aleatórios para embaralhamento
                        const initialShuffling = Array.from({ length: 5 }, () => 
                          (Math.floor(Math.random() * 200) + 1).toString().padStart(3, '0')
                        );
                        setShufflingNumbers(initialShuffling);
                        
                        // Intervalo para embaralhar os números durante o suspense
                        const shuffleInterval = setInterval(() => {
                          setShufflingNumbers(Array.from({ length: 5 }, () => 
                            (Math.floor(Math.random() * 200) + 1).toString().padStart(3, '0')
                          ));
                        }, 100); // Troca a cada 100ms
                        
                        // Desacelerar o embaralhamento nos últimos 2 segundos
                        setTimeout(() => {
                          clearInterval(shuffleInterval);
                          
                          // Embaralhamento mais lento para criar suspense
                          const slowShuffleInterval = setInterval(() => {
                            setShufflingNumbers(Array.from({ length: 5 }, () => 
                              (Math.floor(Math.random() * 200) + 1).toString().padStart(3, '0')
                            ));
                          }, 300); // Troca a cada 300ms
                          
                          // Parar completamente e mostrar resultado
                          setTimeout(() => {
                            clearInterval(slowShuffleInterval);
                            // Mostrar os números reais por 1 segundo antes de revelar
                            setShufflingNumbers(results.map(r => r.number));
                            
                            setTimeout(() => {
                              setShowSuspense(false);
                              setShufflingNumbers([]);
                              showToast(`🎆 Sorteio realizado com sucesso!`, 'success');
                            }, 1000);
                          }, 2000);
                        }, 4000);
                      } else {
                        // Sorteio oficial com todos os números vendidos
                        showToast('🎉 Sorteio oficial pode ser realizado! Todos os números foram vendidos!', 'success');
                      }
                    }}
                    className="bg-purple-600 text-white p-3 rounded-lg font-bold hover:bg-purple-700"
                  >
                    Verificar Sorteio
                  </button>
                </div>
              </div>
              
              {/* Últimos 3 Números Vendidos */}
              {Object.values(numbersData).some(data => (data as {status: string}).status === 'sold') && (
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Últimos 3 Números Vendidos
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(numbersData)
                      .filter(([_, data]) => (data as {status: string, timestamp?: number}).status === 'sold')
                      .sort(([_, a], [__, b]) => ((b as {timestamp?: number}).timestamp || 0) - ((a as {timestamp?: number}).timestamp || 0))
                      .slice(0, 3)
                      .map(([number, data]) => {
                        const typedData = data as {name: string, phone: string, status: string, timestamp?: number};
                        return (
                          <div key={number} className="bg-white p-3 rounded-lg border border-green-200 flex justify-between items-center">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-black text-lg text-green-700">#{number}</span>
                                <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                                  VENDIDO
                                </span>
                              </div>
                              <p className="text-sm font-medium text-gray-800">{typedData.name}</p>
                              <p className="text-xs text-gray-600">{typedData.phone}</p>
                            </div>
                            <span className="text-xs text-gray-500">
                              {typedData.timestamp ? new Date(typedData.timestamp).toLocaleString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit'
                              }) : 'Agora'}
                            </span>
                          </div>
                        );
                      })
                    }
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Venda Direta (Admin) */}
      {showDirectSaleModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 z-10">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-gray-900">
                  💰 Venda Direta - Admin
                </h3>
                <button 
                  onClick={() => {
                    setShowDirectSaleModal(false);
                    setSelectedDirectSaleNumbers([]);
                    setBuyerName('');
                    setBuyerPhone('');
                  }} 
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                📈 Selecione os números que o cliente deseja comprar e preencha os dados para finalizar a venda diretamente.
              </p>
              
              {/* Grid de Números para Seleção */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-800 mb-3">Selecionar Números:</h4>
                <div className="grid grid-cols-10 gap-2 max-h-60 overflow-y-auto p-2 border rounded-lg bg-gray-50">
                  {numbers.filter(n => n.status === 'available').map((num) => (
                    <button
                      key={num.id}
                      onClick={() => {
                        setSelectedDirectSaleNumbers(prev => 
                          prev.includes(num.id) 
                            ? prev.filter(id => id !== num.id) 
                            : [...prev, num.id]
                        );
                      }}
                      className={`
                        aspect-square flex items-center justify-center text-xs font-bold rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-sm
                        ${
                          selectedDirectSaleNumbers.includes(num.id)
                            ? 'bg-red-600 text-white shadow-lg shadow-red-200 border-2 border-red-400'
                            : 'bg-green-100 text-green-700 hover:bg-green-200 border border-green-200 hover:border-green-300'
                        }
                      `}
                    >
                      {num.number}
                    </button>
                  ))}
                </div>
                {selectedDirectSaleNumbers.length === 0 && (
                  <p className="text-gray-500 text-sm mt-2 text-center">Selecione pelo menos um número para continuar</p>
                )}
              </div>
              
              {/* Resumo da Seleção */}
              {selectedDirectSaleNumbers.length > 0 && (
                <div className="bg-red-50 p-4 rounded-xl mb-6 border border-red-200">
                  <p className="text-red-900 font-bold text-sm mb-2">Números selecionados:</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedDirectSaleNumbers.map(num => (
                      <span key={num} className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                        {num}
                      </span>
                    ))}
                  </div>
                  <p className="text-red-900 font-black text-lg">
                    Total: R$ {(selectedDirectSaleNumbers.length * config.price).toFixed(2).replace('.', ',')}
                  </p>
                </div>
              )}
              
              {/* Formulário de Dados do Comprador */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Nome do Comprador *
                  </label>
                  <input 
                    type="text" 
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Nome completo do cliente"
                    className="w-full border-2 border-gray-200 p-3 rounded-lg outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all text-base text-gray-900 placeholder:text-gray-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    WhatsApp / Telefone *
                  </label>
                  <input 
                    type="tel" 
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full border-2 border-gray-200 p-3 rounded-lg outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all text-base text-gray-900 placeholder:text-gray-500"
                  />
                </div>
              </div>
              
              {/* Botões */}
              <div className="flex gap-3 justify-end">
                <button 
                  onClick={() => {
                    setShowDirectSaleModal(false);
                    setSelectedDirectSaleNumbers([]);
                    setBuyerName('');
                    setBuyerPhone('');
                  }}
                  className="px-6 py-3 text-gray-500 font-medium hover:text-gray-700 rounded-lg"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => {
                    if (selectedDirectSaleNumbers.length === 0) {
                      showToast('Selecione pelo menos um número!', 'error');
                      return;
                    }
                    if (!buyerName.trim() || !buyerPhone.trim()) {
                      showToast('Preencha todos os dados do comprador!', 'error');
                      return;
                    }
                    
                    // Marcar números como vendidos
                    const newState = {...numbersState};
                    const newData = {...numbersData};
                    selectedDirectSaleNumbers.forEach(num => {
                      newState[num] = 'sold';
                      newData[num] = {
                        name: buyerName.trim(),
                        phone: buyerPhone.trim(),
                        status: 'sold',
                        timestamp: Date.now()
                      };
                    });
                    
                    setNumbersState(newState);
                    setNumbersData(newData);
                    
                    // Limpar e fechar
                    const count = selectedDirectSaleNumbers.length;
                    setShowDirectSaleModal(false);
                    setSelectedDirectSaleNumbers([]);
                    setBuyerName('');
                    setBuyerPhone('');
                    
                    showToast(`${count} número${count > 1 ? 's' : ''} vendido${count > 1 ? 's' : ''} para ${buyerName}!`, 'success');
                  }}
                  disabled={selectedDirectSaleNumbers.length === 0 || !buyerName.trim() || !buyerPhone.trim()}
                  className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  💰 Confirmar Venda
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Gerenciamento de Números */}
      {showNumbersManagement && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[95vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2">📋 Gerenciamento de Números</h3>
                  <p className="text-blue-100 text-sm">Visualize e edite todos os números da rifa</p>
                </div>
                <button 
                  onClick={() => {
                    setShowNumbersManagement(false);
                    setEditingNumber(null);
                    setEditName('');
                    setEditPhone('');
                  }} 
                  className="text-blue-200 hover:text-white p-2 hover:bg-blue-600 rounded-lg transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Filtros */}
            <div className="p-4 bg-gray-50 border-b">
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setFilterStatus('all')} className={`px-4 py-2 rounded-lg font-medium transition ${ filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-blue-50' }`}>Todos ({numbers.length})</button>
                <button onClick={() => setFilterStatus('available')} className={`px-4 py-2 rounded-lg font-medium transition ${ filterStatus === 'available' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-green-50' }`}>Disponíveis ({numbers.filter(n => n.status === 'available').length})</button>
                <button onClick={() => setFilterStatus('reserved')} className={`px-4 py-2 rounded-lg font-medium transition ${ filterStatus === 'reserved' ? 'bg-yellow-600 text-white' : 'bg-white text-gray-700 hover:bg-yellow-50' }`}>Reservados ({numbers.filter(n => n.status === 'reserved').length})</button>
                <button onClick={() => setFilterStatus('sold')} className={`px-4 py-2 rounded-lg font-medium transition ${ filterStatus === 'sold' ? 'bg-red-600 text-white' : 'bg-white text-gray-700 hover:bg-red-50' }`}>Vendidos ({numbers.filter(n => n.status === 'sold').length})</button>
              </div>
            </div>

            {/* Lista de Números */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid gap-3">
                {numbers
                  .filter(num => filterStatus === 'all' || num.status === filterStatus)
                  .map((num) => {
                    const data = numbersData[num.id];
                    const isEditing = editingNumber === num.id;
                    
                    return (
                      <div key={num.id} className={`border rounded-xl p-4 transition-all ${
                        num.status === 'sold' ? 'bg-red-50 border-red-200' :
                        num.status === 'reserved' ? 'bg-yellow-50 border-yellow-200' :
                        'bg-green-50 border-green-200'
                      }`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            {/* Número */}
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm ${
                              num.status === 'sold' ? 'bg-red-500 text-white' :
                              num.status === 'reserved' ? 'bg-yellow-500 text-white' :
                              'bg-green-500 text-white'
                            }`}>
                              {num.id}
                            </div>
                            
                            {/* Dados do Cliente */}
                            <div className="flex-1">
                              {data ? (
                                isEditing ? (
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <input 
                                      type="text" 
                                      value={editName}
                                      onChange={(e) => setEditName(e.target.value)}
                                      placeholder="Nome do comprador"
                                      className="border rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500"
                                    />
                                    <input 
                                      type="text" 
                                      value={editPhone}
                                      onChange={(e) => setEditPhone(e.target.value)}
                                      placeholder="Telefone / WhatsApp"
                                      className="border rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500"
                                    />
                                  </div>
                                ) : (
                                  <div>
                                    <p className="font-semibold text-gray-800">{data.name}</p>
                                    <p className="text-sm text-gray-600">{data.phone}</p>
                                    {data.timestamp && (
                                      <p className="text-xs text-gray-500">{new Date(data.timestamp).toLocaleString('pt-BR')}</p>
                                    )}
                                  </div>
                                )
                              ) : (
                                <p className="text-gray-500 font-medium">Disponível</p>
                              )}
                            </div>

                            {/* Status Badge */}
                            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                              num.status === 'sold' ? 'bg-red-500 text-white' :
                              num.status === 'reserved' ? 'bg-yellow-500 text-white' :
                              'bg-green-500 text-white'
                            }`}>
                              {num.status === 'sold' ? 'VENDIDO' : num.status === 'reserved' ? 'RESERVADO' : 'DISPONÍVEL'}
                            </div>
                          </div>
                          
                          {/* Ações */}
                          {data && (
                            <div className="flex gap-2 ml-4">
                              {isEditing ? (
                                <>
                                  <button
                                    onClick={() => {
                                      if (editName.trim() && editPhone.trim()) {
                                        setNumbersData(prev => ({
                                          ...prev,
                                          [num.id]: {
                                            ...prev[num.id],
                                            name: editName.trim(),
                                            phone: editPhone.trim()
                                          }
                                        }));
                                        setEditingNumber(null);
                                        setEditName('');
                                        setEditPhone('');
                                        showToast(`Dados do número ${num.id} atualizados!`, 'success');
                                      } else {
                                        showToast('Preencha todos os campos!', 'error');
                                      }
                                    }}
                                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                  >
                                    Salvar
                                  </button>
                                  <button
                                    onClick={() => {
                                      setEditingNumber(null);
                                      setEditName('');
                                      setEditPhone('');
                                    }}
                                    className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                  >
                                    Cancelar
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => {
                                      setEditingNumber(num.id);
                                      setEditName(data.name || '');
                                      setEditPhone(data.phone || '');
                                    }}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                  >
                                    Editar
                                  </button>
                                  {num.status === 'reserved' && (
                                    <button
                                      onClick={() => {
                                        setNumbersState(prev => ({...prev, [num.id]: 'sold'}));
                                        setNumbersData(prev => ({
                                          ...prev,
                                          [num.id]: {
                                            ...prev[num.id],
                                            status: 'sold',
                                            timestamp: Date.now()
                                          }
                                        }));
                                        showToast(`Número ${num.id} confirmado como VENDIDO!`, 'success');
                                      }}
                                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                    >
                                      Confirmar
                                    </button>
                                  )}
                                  <button
                                    onClick={() => {
                                      if (confirm(`Liberar número ${num.id}?`)) {
                                        setNumbersState(prev => ({...prev, [num.id]: 'available'}));
                                        setNumbersData(prev => {
                                          const newData = {...prev};
                                          delete newData[num.id];
                                          return newData;
                                        });
                                        showToast(`Número ${num.id} liberado!`, 'success');
                                      }
                                    }}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                  >
                                    Liberar
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                }
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal PIX */}
      {showPixModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[95vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 z-10">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-gray-900">
                  Pagamento via PIX
                </h3>
                <button 
                  onClick={() => setShowPixModal(false)} 
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-4 text-center">
              {/* Informações do usuário */}
              <div className="text-left bg-blue-50 p-3 rounded-xl mb-3">
                <p className="text-blue-900 font-bold text-xs mb-1">Dados da reserva:</p>
                <div className="space-y-0.5 text-xs">
                  <p><span className="font-medium text-gray-800">Nome:</span> <span className="text-gray-900 font-medium">{userName}</span></p>
                  <p><span className="font-medium text-gray-800">Telefone:</span> <span className="text-gray-900 font-medium">{userPhone}</span></p>
                  <p><span className="font-medium text-gray-800">Números:</span> <span className="text-gray-900 font-medium">{selectedNumbers.join(', ')}</span></p>
                </div>
              </div>
              
              {/* QR Code */}
              <div className="bg-white p-2 inline-block border-2 border-gray-50 rounded-xl mb-3">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(config.pixKey)}`}
                  alt="QR Code PIX" 
                  className="w-32 h-32"
                />
              </div>
              
              {/* Chave PIX */}
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  Chave PIX
                </p>
                <div className="bg-gray-50 p-2 rounded-lg">
                  <span className="font-mono text-gray-800 font-bold break-all text-sm">
                    {config.pixKey}
                  </span>
                </div>
              </div>

              {/* Valor */}
              <div className="bg-blue-600 text-white p-3 rounded-xl mb-3">
                <p className="text-blue-100 text-xs mb-1">Valor total</p>
                <p className="text-2xl font-black font-mono">
                  R$ {(selectedNumbers.length * config.price).toFixed(2).replace('.', ',')}
                </p>
              </div>

              {/* Instruções */}
              <div className="text-left bg-green-50 p-3 rounded-xl border border-green-100 mb-4">
                <p className="text-green-900 text-xs font-bold mb-1">
                  Após o pagamento:
                </p>
                <p className="text-green-800 text-xs">
                  Envie o comprovante via WhatsApp para confirmar seus números.
                </p>
              </div>

              {/* Botão */}
              <button 
                onClick={() => {
                  // Marcar números como reservados
                  const newState = {...numbersState};
                  const newData = {...numbersData};
                  selectedNumbers.forEach(num => {
                    newState[num] = 'reserved';
                    newData[num] = {
                      name: userName,
                      phone: userPhone,
                      status: 'reserved',
                      timestamp: Date.now()
                    };
                  });
                  setNumbersState(newState);
                  setNumbersData(newData);
                  
                  // Limpar estados
                  setShowPixModal(false);
                  setSelectedNumbers([]);
                  setUserName('');
                  setUserPhone('');
                  
                  showToast('🎉 Reserva confirmada com sucesso! Envie o comprovante via WhatsApp para garantir seus números.', 'success');
                }}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition"
              >
                ✅ Confirmar Pagamento
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Resultado do Sorteio */}
      {showDrawResult && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
            {/* Header com confetes */}
            <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 text-white p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full animate-bounce"></div>
                <div className="absolute top-8 right-8 w-6 h-6 bg-white rounded-full animate-pulse"></div>
                <div className="absolute bottom-6 left-12 w-4 h-4 bg-white rounded-full animate-ping"></div>
                <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full animate-bounce delay-300"></div>
              </div>
              <h2 className="text-3xl font-black mb-2 relative z-10">🎉 RESULTADO DO SORTEIO 🎉</h2>
              <p className="text-yellow-100 text-lg font-medium relative z-10">✨ Parabéns aos ganhadores! ✨</p>
              <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-xl p-3 inline-block relative z-10">
                <p className="text-sm font-semibold">⚠️ Simulação com {drawResults.length} número{drawResults.length > 1 ? 's' : ''} sorteado{drawResults.length > 1 ? 's' : ''}</p>
              </div>
            </div>

            {/* Lista de Ganhadores */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <div className="space-y-4">
                {drawResults.map((result, index) => (
                  <div key={index} className={`
                    relative p-6 rounded-2xl border-2 transform transition-all hover:scale-[1.02] hover:shadow-xl
                    ${
                      result.position === 1 ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300 shadow-yellow-200/50' :
                      result.position === 2 ? 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300 shadow-gray-200/50' :
                      result.position === 3 ? 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300 shadow-orange-200/50' :
                      'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300 shadow-blue-200/50'
                    }
                    shadow-lg
                  `}>
                    {/* Posição */}
                    <div className={`
                      absolute -top-3 -left-3 w-12 h-12 rounded-full flex items-center justify-center font-black text-white shadow-lg
                      ${
                        result.position === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                        result.position === 2 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                        result.position === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                        'bg-gradient-to-br from-blue-400 to-blue-600'
                      }
                    `}>
                      {result.position}º
                    </div>

                    <div className="ml-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">{result.prize}</h3>
                          <div className="flex items-center gap-3 text-lg">
                            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border">
                              <span className="font-black text-gray-700">Número {result.number}</span>
                            </div>
                            <div className="text-gray-600">→</div>
                            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border">
                              <span className="font-bold text-gray-800">{result.winner}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`
                            text-4xl
                            ${
                              result.position === 1 ? '🥇' :
                              result.position === 2 ? '🥈' :
                              result.position === 3 ? '🥉' :
                              '🏆'
                            }
                          `}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-6 border-t">
              <div className="text-center">
                <button 
                  onClick={() => {
                    setShowDrawResult(false);
                    setDrawResults([]);
                  }}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  ✨ Fechar Resultado
                </button>
                <p className="text-gray-500 text-sm mt-4">
                  🎁 Rifa Solidária - Ajude o Samuel no seu tratamento
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Resultado do Sorteio */}
      {showDrawResult && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden">
            {showSuspense ? (
              /* Tela de Suspense */
              <div className="p-12 text-center">
                {/* Header do Suspense */}
                <div className="mb-8">
                  <h2 className="text-4xl font-black text-gray-800 mb-4 animate-pulse">
                    🎆 REALIZANDO SORTEIO 🎆
                  </h2>
                  <p className="text-xl text-gray-600 font-medium">
                    Preparando os resultados...
                  </p>
                </div>

                {/* Animação Central */}
                <div className="relative mb-8">
                  {/* Roleta Giratória */}
                  <div className="w-32 h-32 mx-auto mb-6 relative">
                    <div className="absolute inset-0 border-8 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-4 border-4 border-orange-400 border-b-transparent rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1s'}}></div>
                    <div className="absolute inset-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-3xl font-bold animate-pulse">🏆</span>
                    </div>
                  </div>

                  {/* Números Flutuantes */}
                  <div className="flex justify-center gap-4 mb-6">
                    {shufflingNumbers.map((number, index) => (
                      <div 
                        key={index} 
                        className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg animate-bounce shadow-lg"
                        style={{animationDelay: `${index * 0.2}s`}}
                      >
                        {number}
                      </div>
                    ))}
                  </div>

                  {/* Texto Animado */}
                  <div className="space-y-3 text-gray-600">
                    <p className="animate-pulse font-medium">🔄 Embaralhando todos os números...</p>
                    <p className="animate-pulse font-medium" style={{animationDelay: '0.5s'}}>🎯 Selecionando os ganhadores...</p>
                    <p className="animate-pulse font-medium" style={{animationDelay: '1s'}}>🏆 Definindo os prêmios...</p>
                    <p className="animate-pulse font-medium text-blue-600" style={{animationDelay: '1.5s'}}>✨ Quase pronto...</p>
                  </div>
                </div>

                {/* Barra de Progresso */}
                <div className="bg-gray-200 rounded-full h-3 mb-4 overflow-hidden">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full rounded-full" style={{
                    width: '100%', 
                    animation: 'progress 6s linear forwards'
                  }}></div>
                </div>
                <p className="text-sm text-gray-500 font-medium">Aguarde alguns segundos...</p>

                {/* CSS para animação da barra */}
                <style dangerouslySetInnerHTML={{__html: `
                  @keyframes progress {
                    0% { width: 0%; }
                    100% { width: 100%; }
                  }
                `}} />
              </div>
            ) : (
              /* Resultado Real */
              <>
                {/* Header com confetes */}
                <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 text-white p-4 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white rounded-full animate-bounce"></div>
                    <div className="absolute top-8 right-8 w-6 h-6 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute bottom-6 left-12 w-4 h-4 bg-white rounded-full animate-ping"></div>
                    <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full animate-bounce delay-300"></div>
                  </div>
                  <h2 className="text-2xl font-black mb-1 relative z-10 animate-in slide-in-from-top duration-1000">🎉 RESULTADO DO SORTEIO 🎉</h2>
                  <p className="text-yellow-100 text-sm font-medium relative z-10 animate-in slide-in-from-bottom duration-1000">✨ Parabéns aos ganhadores! ✨</p>
                  <div className="mt-2 bg-white/20 backdrop-blur-sm rounded-lg p-2 inline-block relative z-10 animate-in zoom-in duration-1000">
                    <p className="text-xs font-semibold">⚠️ Simulação com {drawResults.length} números sorteados</p>
                  </div>
                </div>

                {/* Lista de Ganhadores */}
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-2">
                    {drawResults.map((result, index) => (
                      <div 
                        key={index} 
                        className={`
                          relative p-3 rounded-xl border transform transition-all hover:scale-[1.01] hover:shadow-lg animate-in slide-in-from-left duration-700
                          ${
                            result.position === 1 ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300 shadow-yellow-200/50' :
                            result.position === 2 ? 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300 shadow-gray-200/50' :
                            result.position === 3 ? 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-300 shadow-orange-200/50' :
                            'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300 shadow-blue-200/50'
                          }
                          shadow-md
                        `}
                        style={{animationDelay: `${index * 200}ms`}}
                      >
                        {/* Posição */}
                        <div className={`
                          absolute -top-2 -left-2 w-8 h-8 rounded-full flex items-center justify-center font-black text-white shadow-lg animate-in zoom-in duration-500 text-sm
                          ${
                            result.position === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                            result.position === 2 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                            result.position === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                            'bg-gradient-to-br from-blue-400 to-blue-600'
                          }
                        `} style={{animationDelay: `${index * 300}ms`}}>
                          {result.position}º
                        </div>

                        <div className="ml-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-800 mb-2">{result.prize}</h3>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                {/* Número Sorteado */}
                                <div className="bg-white px-3 py-2 rounded-lg shadow-sm border">
                                  <div className="text-center">
                                    <span className="text-xs text-gray-500 font-medium block">🎲 Número</span>
                                    <span className="font-black text-lg text-blue-600">{result.number}</span>
                                  </div>
                                </div>
                                
                                {/* Nome do Ganhador */}
                                <div className="bg-white px-3 py-2 rounded-lg shadow-sm border">
                                  <div className="text-center">
                                    <span className="text-xs text-gray-500 font-medium block">👤 Ganhador</span>
                                    <span className="font-bold text-sm text-gray-800 truncate block">{result.winner}</span>
                                  </div>
                                </div>
                                
                                {/* Telefone */}
                                <div className="bg-white px-3 py-2 rounded-lg shadow-sm border">
                                  <div className="text-center">
                                    <span className="text-xs text-gray-500 font-medium block">📱 Telefone</span>
                                    <span className="font-medium text-sm text-gray-700 truncate block">{numbersData[result.number]?.phone || 'N/A'}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="text-4xl animate-in zoom-in duration-500" style={{animationDelay: `${index * 400}ms`}}>
                              {result.position === 1 ? '🥇' : result.position === 2 ? '🥈' : result.position === 3 ? '🥉' : '🏆'}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Fixo */}
                <div className="bg-gray-50 p-4 border-t animate-in slide-in-from-bottom duration-1000 flex-shrink-0">
                  <div className="text-center">
                    <button 
                      onClick={() => {
                        setShowDrawResult(false);
                        setDrawResults([]);
                        setShowSuspense(false);
                        setShufflingNumbers([]);
                      }}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                      ✨ Fechar Resultado
                    </button>
                    <p className="text-gray-500 text-xs mt-2">
                      🎁 Rifa Solidária - Ajude o Samuel no seu tratamento
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.show && (
        <div className="fixed top-4 right-4 z-[60] animate-in slide-in-from-right-2 duration-300">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border-l-4 max-w-sm ${
            toast.type === 'success' 
              ? 'bg-green-50 border-green-500 text-green-800' 
              : 'bg-red-50 border-red-500 text-red-800'
          }`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
              toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
            }`}>
              {toast.type === 'success' ? (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => setToast({show: false, message: '', type: 'success'})}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
