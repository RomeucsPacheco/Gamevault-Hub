import React from 'react';

const FilterGroup = ({ selectedGenre, onGenreSelect }) => {
  const genres = [
    { id: '', name: 'Todos' },
    { id: '4', name: 'Ação' },
    { id: '5', name: 'RPG' },
    { id: '3', name: 'Aventura' },
    { id: '2', name: 'Shooter' },
    { id: '7', name: 'Puzzle' },
    { id: '1', name: 'Corrida' }
  ];

  return (
    <div className="flex flex-wrap gap-2 justify-center py-6">
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onGenreSelect(genre.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            selectedGenre === genre.id
              ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]' // Efeito neon quando selecionado
              : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800 hover:text-gray-200 border border-zinc-800'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
};

export default FilterGroup;
