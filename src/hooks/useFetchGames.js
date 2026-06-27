import { useState, useEffect } from 'react';

/**
 * Custom Hook: useFetchGames
 * 
 * Este hook isola a lógica de comunicação com a RAWG API, separando a responsabilidade 
 * de requisição de dados dos componentes de UI.
 */
const useFetchGames = (query, genre) => {
  // === APLICAÇÃO DO useState ===
  // Aqui usamos o useState para gerenciar três estados fundamentais de uma requisição:
  // 1. games: armazena a lista de jogos retornada pela API.
  // 2. loading: indica se a requisição está em andamento, permitindo mostrar um "Carregando...".
  // 3. error: armazena qualquer erro que ocorra durante o fetch.
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // === APLICAÇÃO DO useEffect ===
  // O useEffect é crucial aqui porque lidar com chamadas de rede é um "Side Effect" (efeito colateral).
  // Não podemos fazer isso diretamente no corpo do componente/hook, senão aconteceria a cada renderização.
  // As dependências [query, genre] garantem que a API só seja chamada novamente se a busca ou o filtro mudarem.
  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const apiKey = import.meta.env.VITE_RAWG_API_KEY;
        let url = `https://api.rawg.io/api/games?key=${apiKey}&page_size=24`;
        
        if (query) {
          url += `&search=${query}`;
        }
        if (genre) {
          url += `&genres=${genre}`;
        }

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Falha ao buscar dados da API');
        }
        
        const data = await response.json();
        // Atualizamos o estado 'games' com os resultados obtidos
        setGames(data.results);
      } catch (err) {
        // Em caso de erro, atualizamos o estado 'error'
        setError(err.message);
      } finally {
        // Independentemente de sucesso ou falha, encerramos o estado de loading
        setLoading(false);
      }
    };

    // Chamamos a função de fetch assíncrona
    fetchGames();
  }, [query, genre]); // Array de dependências: o hook reage a mudanças nestas variáveis.

  return { games, loading, error };
};

export default useFetchGames;
