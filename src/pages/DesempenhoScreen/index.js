import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { useIsFocused } from "@react-navigation/native";

export default function DesempenhoScreen() {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState(null);
  const isFocused = useIsFocused();

  const carregarDashboard = async () => {
    try {
      setErro(null);
      const res = await fetch("https://asc-production.up.railway.app/dashboard");
      if (!res.ok) throw new Error("Erro ao buscar dados");
      const data = await res.json();
      setDados(data);
    } catch (err) {
      console.error("Erro ao carregar dashboard:", err);
      setErro("Não foi possível carregar o dashboard. Tente novamente mais tarde.");
    }
  };

  useEffect(() => {
    if (isFocused) {
      carregarDashboard();
    }
  }, [isFocused]);

  if (erro) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "red", textAlign: "center" }}>{erro}</Text>
      </View>
    );
  }

  if (!dados) return <ActivityIndicator size="large" color="#000" />;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>📊 Dashboard</Text>

      <Text>💰 Faturamento Mensal: R$ {(dados?.faturamento_mensal ?? 0).toFixed(2)}</Text>
      <Text>💵 Faturamento Anual: R$ {(dados?.faturamento_anual ?? 0).toFixed(2)}</Text>

      <View style={{ marginTop: 20 }}>
        <Text style={{ fontWeight: "bold" }}>📦 Produto Mais Vendido</Text>
        <Text>Nome: {dados?.produto_mais_vendido?.nome ?? "—"}</Text>
        <Text>Quantidade: {dados?.produto_mais_vendido?.quantidade ?? 0}</Text>
        <Text>
          Valor Total: R$ {(dados?.produto_mais_vendido?.valor_total ?? 0).toFixed(2)}
        </Text>
      </View>
    </View>
  );
}
