import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, Dimensions } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { LineChart, BarChart } from "react-native-chart-kit";

export default function DesempenhoScreen() {
  const [faturamento, setFaturamento] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const [tooltip, setTooltip] = useState(null);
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

  // Dados para gráfico de faturamento
  const meses = faturamento.mensal.map((item) => item.mes);
  const valores = faturamento.mensal.map((item) => item.valor_total);

  // Dados para gráfico de produtos
  const nomesProdutos = produtos.map((p) => p.produto);
  const quantidades = produtos.map((p) => p.quantidade_total);

  return (
    <ScrollView style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>📊 Dashboard</Text>
      <Text>💵 Faturamento Anual: R$ {faturamento.anual.toFixed(2)}</Text>

      {/* === GRÁFICO DE FATURAMENTO === */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>📅 Faturamento Mensal</Text>
      <BarChart
        data={{
          labels: meses,
          datasets: [{ data: valores }],
        }}
        width={screenWidth}
        height={260}
        yAxisLabel="R$"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#d4fc79",
          backgroundGradientTo: "#96e6a1",
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          propsForLabels: { fontSize: 10 },
          propsForBackgroundLines: { strokeDasharray: "" },
        }}
        showValuesOnTopOfBars={true}
        fromZero={true}
        style={{ marginVertical: 8, borderRadius: 16, elevation: 3 }}
        onDataPointClick={(data) => {
          setTooltip({
            x: data.x,
            y: data.y,
            value: data.value,
          });
          setTimeout(() => setTooltip(null), 2000);
        }}
      />

      {tooltip && (
        <View
          style={{
            position: "absolute",
            left: tooltip.x,
            top: tooltip.y - 40,
            backgroundColor: "rgba(0,0,0,0.7)",
            padding: 6,
            borderRadius: 6,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>R$ {tooltip.value.toFixed(2)}</Text>
        </View>
      )}

      {/* === GRÁFICO DE PRODUTOS === */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>📦 Produtos Mais Vendidos</Text>
      <LineChart
        data={{
          labels: nomesProdutos,
          datasets: [{ data: quantidades }],
        }}
        width={screenWidth}
        height={260}
        yAxisSuffix="u"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#89f7fe",
          backgroundGradientTo: "#66a6ff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          propsForDots: { r: "6", strokeWidth: "2", stroke: "#000" },
        }}
        bezier
        style={{ marginVertical: 8, borderRadius: 16, elevation: 3 }}
        onDataPointClick={(data) => {
          setTooltip({
            x: data.x,
            y: data.y,
            value: data.value,
          });
          setTimeout(() => setTooltip(null), 2000);
        }}
      />

      {tooltip && (
        <View
          style={{
            position: "absolute",
            left: tooltip.x,
            top: tooltip.y - 40,
            backgroundColor: "rgba(0,0,0,0.7)",
            padding: 6,
            borderRadius: 6,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>{tooltip.value} unid.</Text>
        </View>
      )}
    </ScrollView>
  );
}
