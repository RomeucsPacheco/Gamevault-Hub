import React from 'react';
import GameCard from './GameCard';
import { Loader2, AlertCircle, BookmarkX } from 'lucide-react';

const GameGrid = ({ games, loading, error, onGameClick, favorites, wishlist, onToggleFavorite, onToggleWishlist, emptyMessage }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 min-h-[400px]">
        <Loader2 className="w-10 h-10 text-red-600 animate-spin mb-4" />
        <p className="text-gray-400 font-medium animate-pulse">Carregando jogos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-red-950/20 rounded-xl border border-red-900/50">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <p className="text-red-400 font-medium">Erro ao carregar jogos: {error}</p>
      </div>
    );
  }

  if (!games || games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <BookmarkX className="w-16 h-16 text-zinc-700 mb-4" />
        <p className="text-gray-500 text-lg">{emptyMessage || 'Nenhum jogo encontrado.'}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6">
      {games.map((game) => (
        <GameCard 
          key={game.id} 
          game={game} 
          onClick={onGameClick}
          isFavorite={favorites.some(f => f.id === game.id)}
          isWishlisted={wishlist.some(w => w.id === game.id)}
          onToggleFavorite={onToggleFavorite}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
};

export default GameGrid;
