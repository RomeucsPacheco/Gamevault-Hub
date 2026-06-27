import React, { useState, useEffect } from 'react';
import { X, Star, Calendar, MonitorPlay, Heart, BookmarkPlus, Loader2, Languages } from 'lucide-react';

const GameModal = ({ game, onClose, isFavorite, isWishlisted, onToggleFavorite, onToggleWishlist }) => {
  const [gameDetails, setGameDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  // Função auxiliar para traduzir texto usando uma API gratuita (Google Translate não-oficial para testes)
  const translateText = async (text) => {
    if (!text) return text;
    try {
      const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${encodeURIComponent(text)}`);
      const data = await response.json();
      // O Google Translate retorna um array de arrays com as frases traduzidas. Vamos juntá-las:
      return data[0].map(item => item[0]).join('');
    } catch (error) {
      console.error("Erro na tradução:", error);
      return text; // Se falhar, retorna o original em inglês
    }
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const fetchGameDetails = async () => {
      if (!game?.id) return;
      
      setLoadingDetails(true);
      try {
        const apiKey = import.meta.env.VITE_RAWG_API_KEY;
        const response = await fetch(`https://api.rawg.io/api/games/${game.id}?key=${apiKey}`);
        const data = await response.json();
        
        // Primeiro salvamos o dado original em inglês para mostrar rápido
        setGameDetails(data);
        setLoadingDetails(false);

        // Depois, iniciamos a tradução da sinopse em background!
        if (data.description_raw) {
          setIsTranslating(true);
          const translatedDescription = await translateText(data.description_raw);
          
          // Atualizamos o estado novamente, substituindo a descrição pela versão em português
          setGameDetails(prev => ({
            ...prev,
            description_raw: translatedDescription
          }));
          setIsTranslating(false);
        }

      } catch (error) {
        console.error("Erro ao buscar detalhes do jogo:", error);
        setLoadingDetails(false);
      }
    };

    fetchGameDetails();

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-zinc-900 border border-red-900/50 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-300">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-red-600 text-white p-2 rounded-full backdrop-blur-md transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative h-64 sm:h-80 w-full shrink-0">
          <img 
            src={game.background_image || 'https://via.placeholder.com/1200x600'} 
            alt={game.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/80 to-transparent"></div>
          
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">{game.name}</h2>
            <div className="flex flex-wrap gap-3 items-center">
              <span className="flex items-center gap-1 bg-red-600/90 text-white px-3 py-1 rounded-full text-sm font-bold border border-red-500">
                <Star className="w-4 h-4 fill-current" /> {game.rating}
              </span>
              <span className="flex items-center gap-1 bg-zinc-800 text-gray-200 px-3 py-1 rounded-full text-sm border border-zinc-700">
                <Calendar className="w-4 h-4" /> {game.released ? game.released.substring(0,4) : 'N/D'}
              </span>
              
              <div className="flex gap-2 ml-auto">
                <button 
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-medium transition-colors border ${isWishlisted ? 'bg-blue-600 text-white border-blue-500' : 'bg-black/50 text-gray-300 border-zinc-700 hover:bg-blue-600 hover:text-white hover:border-blue-500'}`}
                  onClick={() => onToggleWishlist(game)}
                >
                  <BookmarkPlus className="w-4 h-4" />
                  <span className="hidden sm:inline">{isWishlisted ? 'Na Wishlist' : 'Adicionar Wishlist'}</span>
                </button>
                <button 
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-medium transition-colors border ${isFavorite ? 'bg-red-600 text-white border-red-500' : 'bg-black/50 text-gray-300 border-zinc-700 hover:bg-red-600 hover:text-white hover:border-red-500'}`}
                  onClick={() => onToggleFavorite(game)}
             >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                  <span className="hidden sm:inline">{isFavorite ? 'Favoritado' : 'Favoritar'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              
              <div>
                <div className="flex items-center justify-between border-b border-red-900/30 pb-2 mb-3">
                  <h3 className="text-xl font-bold text-red-500">Sobre o Jogo</h3>
                  
                  {/* Feedback visual de que a tradução está ocorrendo */}
                  {isTranslating && (
                    <span className="flex items-center gap-1 text-xs text-red-400 animate-pulse bg-red-950/40 px-2 py-1 rounded">
                      <Languages className="w-3 h-3" /> Traduzindo para o Português...
                    </span>
                  )}
                </div>

                {loadingDetails ? (
                  <div className="flex items-center gap-2 text-gray-400">
                    <Loader2 className="w-5 h-5 animate-spin text-red-600" />
                    <span>Carregando do banco de dados...</span>
                  </div>
                ) : gameDetails?.description_raw ? (
                  <p className="text-gray-300 leading-relaxed text-sm text-justify whitespace-pre-line">
                    {gameDetails.description_raw}
                  </p>
                ) : (
                  <p className="text-gray-500 italic">Nenhuma descrição disponível para este título.</p>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-red-500 border-b border-red-900/30 pb-2 mb-3">Gêneros</h3>
                <div className="flex flex-wrap gap-2">
                  {game.genres?.map(g => (
                    <span key={g.id} className="bg-zinc-800 text-gray-300 px-3 py-1 rounded-md text-sm border border-zinc-700">
                      {/* Tradução estática rápida para gêneros comuns */}
                      {g.name === 'Action' ? 'Ação' : 
                       g.name === 'Adventure' ? 'Aventura' : 
                       g.name === 'Racing' ? 'Corrida' : 
                       g.name === 'Strategy' ? 'Estratégia' : 
                       g.name === 'Sports' ? 'Esportes' : 
                       g.name === 'Fighting' ? 'Luta' : 
                       g.name === 'Family' ? 'Família' : 
                       g.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-red-500 border-b border-red-900/30 pb-2 mb-3">Plataformas</h3>
                <ul className="space-y-2">
                  {game.parent_platforms?.map(p => (
                    <li key={p.platform.id} className="flex items-center gap-2 text-gray-300 bg-black/30 p-2 rounded-lg border border-zinc-800/50">
                      <MonitorPlay className="w-4 h-4 text-red-600" />
                      {p.platform.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default GameModal;
