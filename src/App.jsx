import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FilterGroup from './components/FilterGroup';
import GameGrid from './components/GameGrid';
import GameModal from './components/GameModal';
import useFetchGames from './hooks/useFetchGames';
import useLocalStorage from './hooks/useLocalStorage'; // Importamos nosso novo hook!

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);
  
  // === NOVO ESTADO: Controle de Abas ===
  const [activeTab, setActiveTab] = useState('explorar'); // 'explorar', 'favoritos' ou 'wishlist'

  // === USO DO USE LOCAL STORAGE ===
  // Aqui estamos utilizando nosso custom hook. Ele gerencia o array na memória RAM 
  // do React E também sincroniza automaticamente com o localStorage do navegador!
  const [favorites, setFavorites] = useLocalStorage('gamevault_favorites', []);
  const [wishlist, setWishlist] = useLocalStorage('gamevault_wishlist', []);

  const { games, loading, error } = useFetchGames(searchQuery, selectedGenre);

  // === FUNÇÕES DE TOGGLE (Adicionar/Remover) ===
  const toggleFavorite = (game) => {
    // Se o jogo já estiver na lista, remove. Se não, adiciona.
    setFavorites(prevFavs => {
      const isAlreadyFav = prevFavs.some(f => f.id === game.id);
      if (isAlreadyFav) {
        return prevFavs.filter(f => f.id !== game.id); // Remove
      } else {
        return [...prevFavs, game]; // Adiciona
      }
    });
  };

  const toggleWishlist = (game) => {
    setWishlist(prevWish => {
      const isAlreadyWish = prevWish.some(w => w.id === game.id);
      if (isAlreadyWish) {
        return prevWish.filter(w => w.id !== game.id); // Remove
      } else {
        return [...prevWish, game]; // Adiciona
      }
    });
  };

  const handleSearch = (query) => setSearchQuery(query);
  const handleGenreSelect = (genreId) => setSelectedGenre(genreId === selectedGenre ? '' : genreId);
  const handleOpenModal = (game) => setSelectedGame(game);
  const handleCloseModal = () => setSelectedGame(null);

  // Lógica para decidir qual lista de jogos passar para o Grid baseado na aba ativa
  let currentGamesList = games;
  let emptyMessage = 'Nenhum jogo encontrado. Tente buscar por outro termo.';
  
  if (activeTab === 'favoritos') {
    currentGamesList = favorites;
    emptyMessage = 'Você ainda não tem nenhum jogo favorito.';
  } else if (activeTab === 'wishlist') {
    currentGamesList = wishlist;
    emptyMessage = 'Sua lista de desejos está vazia.';
  }

  // Filtragem local se estivermos nas abas Favoritos ou Wishlist
  // (Pois nessas abas não estamos refazendo a chamada na API)
  if (activeTab !== 'explorar') {
    if (searchQuery) {
      currentGamesList = currentGamesList.filter(game => 
        game.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedGenre) {
      // Como a API e a modelagem guardam os gêneros em game.genres
      currentGamesList = currentGamesList.filter(game => 
        game.genres && game.genres.some(g => g.id.toString() === selectedGenre)
      );
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Cabeçalho dinâmico baseado na aba */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 mb-4 tracking-tight">
            {activeTab === 'explorar' && 'Descubra Seu Próximo Jogo'}
            {activeTab === 'favoritos' && 'Meus Favoritos'}
            {activeTab === 'wishlist' && 'Minha Wishlist'}
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {activeTab === 'explorar' && 'Explore milhares de títulos e adicione-os à sua coleção.'}
            {activeTab !== 'explorar' && 'Gerencie os jogos salvos no seu navegador localmente.'}
          </p>
        </div>

        <div className="mb-8 relative z-10">
          <SearchBar onSearch={handleSearch} />
        </div>

        <FilterGroup 
          selectedGenre={selectedGenre} 
          onGenreSelect={handleGenreSelect} 
        />

        <GameGrid 
          games={currentGamesList} 
          loading={activeTab === 'explorar' ? loading : false} 
          error={activeTab === 'explorar' ? error : null} 
          onGameClick={handleOpenModal} 
          favorites={favorites}
          wishlist={wishlist}
          onToggleFavorite={toggleFavorite}
          onToggleWishlist={toggleWishlist}
          emptyMessage={emptyMessage}
        />

      </main>

      {selectedGame && (
        <GameModal 
          game={selectedGame} 
          onClose={handleCloseModal} 
          isFavorite={favorites.some(f => f.id === selectedGame.id)}
          isWishlisted={wishlist.some(w => w.id === selectedGame.id)}
          onToggleFavorite={toggleFavorite}
          onToggleWishlist={toggleWishlist}
        />
      )}
    </div>
  );
}

export default App;
