import React from 'react';
import { Star, Calendar, Heart, BookmarkPlus } from 'lucide-react';

const GameCard = ({ game, onClick, isFavorite, isWishlisted, onToggleFavorite, onToggleWishlist }) => {
  return (
    <div 
      className="bg-zinc-900 rounded-xl overflow-hidden cursor-pointer group hover:scale-105 transition-transform duration-300 border border-zinc-800 hover:border-red-600/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)] flex flex-col h-full relative"
      onClick={() => onClick(game)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={game.background_image || 'https://via.placeholder.com/600x400?text=Sem+Imagem'} 
          alt={game.name}
          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity duration-300"
        />
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1 border border-zinc-700">
          <Star className="w-3 h-3 text-yellow-500 fill-current" />
          <span className="text-white text-xs font-bold">{game.rating}</span>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-white font-bold text-lg leading-tight mb-2 line-clamp-2 pr-12">{game.name}</h3>
        
        <div className="mt-auto flex items-center justify-between text-gray-400 text-sm">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{game.released ? game.released.substring(0, 4) : 'N/D'}</span>
          </div>
          
          <div className="flex gap-1">
             {game.parent_platforms?.slice(0, 3).map((p) => (
                <span key={p.platform.id} className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded text-gray-300">
                  {p.platform.name}
                </span>
             ))}
          </div>
        </div>
      </div>

      {/* Botões de Ação Rápidas (Sobrepostos no Card) */}
      <div className="absolute top-48 right-3 -mt-6 flex gap-2">
        <button 
          className={`p-2 rounded-full shadow-lg transition-colors border ${isWishlisted ? 'bg-blue-600 border-blue-500' : 'bg-zinc-800 border-zinc-700 hover:bg-blue-600/80 hover:border-blue-500'}`}
          onClick={(e) => {
            e.stopPropagation(); // Evita que o clique abra o modal do jogo
            onToggleWishlist(game);
          }}
          title={isWishlisted ? 'Remover da Wishlist' : 'Adicionar à Wishlist'}
        >
          <BookmarkPlus className={`w-4 h-4 ${isWishlisted ? 'text-white' : 'text-gray-300'}`} />
        </button>

        <button 
          className={`p-2 rounded-full shadow-lg transition-colors border ${isFavorite ? 'bg-red-600 border-red-500' : 'bg-zinc-800 border-zinc-700 hover:bg-red-600/80 hover:border-red-500'}`}
          onClick={(e) => {
            e.stopPropagation(); // Evita que o clique abra o modal do jogo
            onToggleFavorite(game);
          }}
          title={isFavorite ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'text-white fill-current' : 'text-gray-300'}`} />
        </button>
      </div>
    </div>
  );
};

export default GameCard;
