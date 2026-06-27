import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  // === APLICAÇÃO DO useState ===
  // O componente SearchBar precisa de seu próprio estado interno para controlar o que está sendo digitado
  // no input de texto antes do usuário decidir pesquisar. Este é o conceito de "Controlled Component".
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (e) => {
    // Atualiza o estado local a cada tecla digitada
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ao submeter o formulário, enviamos o valor para o componente pai (App) através da prop onSearch.
    // Isso demonstra o fluxo de dados unidirecional do React e o padrão "Lifting State Up".
    onSearch(inputValue);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400 group-focus-within:text-red-500 transition-colors" />
      </div>
      <input
        type="text"
        className="block w-full pl-10 pr-3 py-3 border border-red-900/50 rounded-lg leading-5 bg-black/50 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 sm:text-sm transition-all"
        placeholder="Buscar jogos por título..."
        value={inputValue}
        onChange={handleInputChange}
      />
      <button 
        type="submit"
        className="absolute inset-y-1 right-1 px-4 bg-red-700 hover:bg-red-600 text-white text-sm font-medium rounded-md transition-colors"
      >
        Buscar
      </button>
    </form>
  );
};

export default SearchBar;
