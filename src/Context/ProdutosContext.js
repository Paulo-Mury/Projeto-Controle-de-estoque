import React, { createContext, useContext, useState } from "react";

// cria o contexto
const ProdutosContext = createContext();

// mapa de imagens fixo
const imageMap = {
  controle: require("../assets/controle.png"),
  camera: require("../assets/camera.jpg"),
  motor: require("../assets/motorpivotante.png"),
  dvr: require("../assets/dvr32.webp"),
  tdmi: require("../assets/tdmi.webp"),
  dvr8: require("../assets/dvr8.webp"),
  dvr16: require("../assets/dvr16.png"),
  camerad: require("../assets/camdome.png"),
  Motorbas: require("../assets/motorbasculante.webp"),
  motorDes: require("../assets/motordeslizante.png"),
  default: require("../assets/logo.png"),
};

// função pra escolher imagem conforme o nome
const escolherImagem = (nomeProduto) => {
  const nome = nomeProduto.toLowerCase();

  if (nome.includes("controle")) return imageMap.controle;
  if (nome.includes("câmera") || nome.includes("camera")) return imageMap.camera;
  if (nome.includes("motor")) return imageMap.motor;
  if (nome.includes("dvr") || nome.includes("gravador")) return imageMap.dvr;
  if (nome.includes("tdmi") || nome.includes("interfone")) return imageMap.tdmi;
  if (nome.includes("dvr8") || nome.includes("8 canais")) return imageMap.dvr8;
  if (nome.includes("dvr16") || nome.includes("16 Canais")) return imageMap.dvr16;
  if (nome.includes("cameradome") || nome.includes("Dome")) return imageMap.camerad;
  if (nome.includes("MotorBas") || nome.includes("Basculante")) return imageMap.Motorbas;
  if (nome.includes("MotorDes") || nome.includes("Deslizantes")) return imageMap.motorDes;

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
