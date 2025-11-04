import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { Alert } from "react-native";

const ProdutosContext = createContext();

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

const escolherImagem = (nomeProduto) => {
  const nome = nomeProduto.toLowerCase();
  if (nome.includes("controle")) return imageMap.controle;
  if (nome.includes("câmera") || nome.includes("camera")) return imageMap.camera;
  if (nome.includes("motor")) return imageMap.motor;
  if (nome.includes("dvr") || nome.includes("gravador")) return imageMap.dvr;
  if (nome.includes("tdmi") || nome.includes("interfone")) return imageMap.tdmi;
  if (nome.includes("dvr8") || nome.includes("8 canais")) return imageMap.dvr8;
  if (nome.includes("dvr16") || nome.includes("16 canais")) return imageMap.dvr16;
  if (nome.includes("cameradome") || nome.includes("dome")) return imageMap.camerad;
  if (nome.includes("motorbas") || nome.includes("basculante")) return imageMap.Motorbas;
  if (nome.includes("motordes") || nome.includes("deslizantes")) return imageMap.motorDes;
  return imageMap.default;
};

export const ProdutosProvider = ({ children }) => {
  const [produtos, setProdutos] = useState([]);
  const produtosNotificados = useRef(new Set()); // produtos já notificados

  const API_URL = "https://asc-production.up.railway.app";

  const carregarProdutos = async () => {
    try {
      const res = await fetch(`${API_URL}/produtos`);
      const data = await res.json();
      setProdutos(data.map(p => ({ ...p, preco:Number(p.preco), imagem: escolherImagem(p.nome) })));
    } catch (error) {
      console.log("Erro ao carregar produtos:", error);
      Alert.alert("Erro", "Não foi possível carregar os produtos.");
    }
  };

  const adicionarProduto = async (nome, quantidade, preco) => {
    try {
      const res = await fetch(`${API_URL}/produtos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, quantidade, preco }),
      });
      if (!res.ok) throw new Error("Erro ao adicionar produto");
      await carregarProdutos();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível adicionar o produto.");
    }
  };

  const removerProduto = async (id) => {
    try {
      const res = await fetch(`${API_URL}/produtos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erro ao remover produto");
      await carregarProdutos();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível remover o produto.");
    }
  };

  const atualizarQuantidade = async (id, quantidade) => {
    try {
      const res = await fetch(`${API_URL}/produtos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantidade }),
      });
      if (!res.ok) throw new Error("Erro ao atualizar quantidade");
      await carregarProdutos();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível atualizar a quantidade.");
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  // ALERTA GLOBAL DE ESTOQUE BAIXO
  useEffect(() => {
    // Filtra produtos com estoque baixo e que ainda não foram notificados
    const produtosBaixoEstoque = produtos.filter(
      (p) => p.quantidade <= 10 && !produtosNotificados.current.has(p.id)
    );

    if (produtosBaixoEstoque.length > 0) {
      const nomes = produtosBaixoEstoque
        .map((p) => `${p.nome} (${p.quantidade})`)
        .join(", ");
      Alert.alert(
        "Atenção",
        `Estoque acabando dos seguintes produtos: ${nomes}`
      );

      produtosBaixoEstoque.forEach((p) => produtosNotificados.current.add(p.id));
    }

    // Remove da lista de notificados produtos que subiram acima de 10
    produtos.forEach((p) => {
      if (p.quantidade > 10 && produtosNotificados.current.has(p.id)) {
        produtosNotificados.current.delete(p.id);
      }
    });
  }, [produtos]);

  return (
    <ProdutosContext.Provider value={{ produtos, carregarProdutos, adicionarProduto, removerProduto, atualizarQuantidade }}>
      {children}
    </ProdutosContext.Provider>
  );
};

export const useProdutos = () => useContext(ProdutosContext);
