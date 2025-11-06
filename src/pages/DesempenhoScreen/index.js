import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { useIsFocused } from "@react-navigation/native";

export default function DesempenhoScreen() {
  const [dados, setDados] = useState(null);
  const isFocused = useIsFocused();

  const carregarDashboard = async () => {
    try {
      const res = await fetch("https://asc-production.up.railway.app/dashboard");

      // 🔹 verifica se o servidor respondeu corretamente
      if (!res.ok) {
        const text = await res.text();
        console.error("Erro do servidor:", text);
        return;
      } 

      // 🔹 tenta converter para JSON apenas se a resposta for válida
      const data = await res.json();
      setDados(data);
    } catch (err) {
      console.error("Erro ao carregar dashboard:", err);
    }
  };

  useEffect(() => {
    if (isFocused) {
      carregarDashboard();
    }
  }, [isFocused]);

  if (!dados) return <ActivityIndicator size="large" color="#000" />;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        📊 Dashboard
      </Text>

      <Text>💰 Faturamento Mensal: R$ {dados.faturamento_mensal.toFixed(2)}</Text>
      <Text>💵 Faturamento Anual: R$ {dados.faturamento_anual.toFixed(2)}</Text>

      <View style={{ marginTop: 20 }}>
        <Text style={{ fontWeight: "bold" }}>📦 Produto Mais Vendido</Text>
        <Text>Nome: {dados.produto_mais_vendido.nome}</Text>
        <Text>Quantidade: {dados.produto_mais_vendido.quantidade}</Text>
        <Text>
          Valor Total: R$ {dados.produto_mais_vendido.valor_total.toFixed(2)}
        </Text>
      </View>
    </View>
  );
}
