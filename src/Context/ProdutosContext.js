import React, { createContext, useContext, useState } from "react";

// cria o contexto
const ProdutosContext = createContext();

// mapa de imagens fixo
const imageMap = {
  controle: require("../assets/controle.png"),
  camera: require("../assets/camera.jpg"),
  motor: require("../assets/motorpivotante.png"),
  dvr: require("../assets/dvr32.webp"),
  default: require("../assets/logo.png"),
};

// função pra escolher imagem conforme o nome
const escolherImagem = (nomeProduto) => {
  const nome = nomeProduto.toLowerCase();

  if (nome.includes("controle")) return imageMap.controle;
  if (nome.includes("câmera") || nome.includes("camera")) return imageMap.camera;
  if (nome.includes("motor")) return imageMap.motor;
  if (nome.includes("dvr") || nome.includes("gravador")) return imageMap.dvr;

  return imageMap.default;
};

// componente Provider — guarda o estado global
export const ProdutosProvider = ({ children }) => {
  const [produtos, setProdutos] = useState([]);

  // adiciona novo produto
  const adicionarProduto = (nome, quantidade, preco) => {
    const novoProduto = {
      id: Date.now(),
      nome: nome.trim(),
      quantidade: Number(quantidade),
      preco: Number(preco.replace(",", ".")),
      imagem: escolherImagem(nome),
    };

    setProdutos((prev) => [...prev, novoProduto]);
  };

  // remove produto
  const removerProduto = (id) => {
    setProdutos((prev) => prev.filter((p) => p.id !== id));
  };

  // exporta valores e funções
  return (
    <ProdutosContext.Provider value={{ produtos, adicionarProduto, removerProduto }}>
      {children}
    </ProdutosContext.Provider>
  );
};

// hook pra usar facilmente nas telas
export const useProdutos = () => useContext(ProdutosContext);
