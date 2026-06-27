import { useState, useEffect } from 'react';

/**
 * Custom Hook: useLocalStorage
 * 
 * Este hook encapsula a lógica de ler e salvar dados no localStorage do navegador.
 * Ele funciona exatamente como o `useState`, mas os dados persistem após o reload da página!
 */
function useLocalStorage(key, initialValue) {
  // === APLICAÇÃO DO useState ===
  // Iniciamos o estado tentando ler o valor do localStorage primeiro.
  // Usamos uma função lazy init (() => {}) para que o acesso ao localStorage 
  // (que pode ser lento) só ocorra na primeira renderização do componente.
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Se existir algo salvo, retornamos o valor em JSON. Se não, usamos o valor inicial (ex: array vazio [])
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // === APLICAÇÃO DO useEffect ===
  // Aqui temos um exemplo maravilhoso de "Sincronização de Estado com Sistema Externo".
  // Toda vez que o estado `storedValue` for alterado pelo usuário (adicionou ou removeu um jogo),
  // este useEffect é ativado e salva automaticamente o novo valor no localStorage.
  useEffect(() => {
    try {
      // Converte o objeto/array para string e salva na memória do navegador
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]); // Executa o efeito apenas se a 'key' ou os 'dados (storedValue)' mudarem

  // Retornamos o valor e a função que altera o valor (exatamente como o useState normal faz)
  return [storedValue, setStoredValue];
}

export default useLocalStorage;
