import React, { createContext, useContext, useState } from "react";

const UsuarioContext = createContext();

export const UsuarioProvider = ({ children }) => {
  const [Funcionario, setFuncionario] = useState([]);

  const adicionarFuncionario = (nome, senha) => {
    const novoFuncionario = {
      id: Date.now(),
      nome: nome.trim(),
      senha: senha.trim(),
    };
    setFuncionario((prev) => [...prev, novoFuncionario]);
  };

  const removerFuncionario = (id) => {
    setFuncionario((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <UsuarioContext.Provider value={{ Funcionario, adicionarFuncionario, removerFuncionario }}>
      {children}
    </UsuarioContext.Provider>
  );
};

export const useFuncionario = () => useContext(UsuarioContext);
