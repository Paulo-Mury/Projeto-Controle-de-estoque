import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, Dimensions } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { LineChart, BarChart } from "react-native-chart-kit";

export default function DesempenhoScreen() {
  const [faturamento, setFaturamento] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const isFocused = useIsFocused();
  const screenWidth = Dimensions.get("window").width - 20;

  const carregarDados = async () => {
    try {
      const [fatRes, prodRes] = await Promise.all([
        fetch("https://asc-production.up.railway.app/api/faturamento"),
        fetch("https://asc-production.up.railway.app/api/produtos"),
      ]);

      const fatData = await fatRes.json();
      const prodData = await prodRes.json();

      setFaturamento(fatData);
      setProdutos(prodData);
    } catch (err) {
      console.error("Erro ao carregar dashboard:", err);
    }
  };

  useEffect(() => {
    if (isFocused) carregarDados();
  }, [isFocused]);

  if (!faturamento || produtos.length === 0)
    return <ActivityIndicator size="large" color="#000" style={{ marginTop: 50 }} />;

  // Dados para gráfico de faturamento (barras)
  const meses = faturamento.mensal.map((item) => item.mes);
  const valores = faturamento.mensal.map((item) => item.valor_total);

  // Dados para gráfico de produtos (linhas)
  const nomesProdutos = produtos.map((p) => p.produto);
  const quantidades = produtos.map((p) => p.quantidade_total);

  return (
    <ScrollView style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>📊 Dashboard</Text>

      <Text>💵 Faturamento Anual: R$ {faturamento.anual.toFixed(2)}</Text>

      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
        Faturamento Mensal
      </Text>
      <BarChart
        data={{
          labels: meses,
          datasets: [{ data: valores }],
        }}
        width={screenWidth}
        height={220}
        yAxisLabel="R$"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#f0f0f0",
          backgroundGradientTo: "#e0e0e0",
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        style={{ marginVertical: 8, borderRadius: 16 }}
      />

      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
        Produtos Mais Vendidos
      </Text>
      <LineChart
        data={{
          labels: nomesProdutos,
          datasets: [{ data: quantidades }],
        }}
        width={screenWidth}
        height={220}
        yAxisSuffix="u"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#f0f0f0",
          backgroundGradientTo: "#e0e0e0",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        bezier
        style={{ marginVertical: 8, borderRadius: 16 }}
      />
    </ScrollView>
  );
}
