import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useState, useEffect } from 'react';

export const VendasContext = createContext();

export const VendasProvider = ({ children }) => {
  const [vendas, setVendas] = useState([]);

  useEffect(() => {
    const carregar = async () => {
      const dados = await AsyncStorage.getItem('vendas');
      if (dados) setVendas(JSON.parse(dados));
    };
    carregar();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('vendas', JSON.stringify(vendas));
  }, [vendas]);

  const registrarVenda = (produtoId, quantidade, valorUnitario, funcionario) => {
    const valorTotal = quantidade * valorUnitario;
    const novaVenda = {
      id: Date.now(),
      produtoId,
      quantidade,
      valorTotal,
      funcionario,
      data: new Date().toISOString(),
    };
    setVendas(prev => [...prev, novaVenda]);
  };

  const limparVendas = () => setVendas([]);

  return (
    <VendasContext.Provider value={{ vendas, registrarVenda, limparVendas }}>
      {children}
    </VendasContext.Provider>
  );
};
