import React, { useEffect, useState } from "react";
import { ScrollView, Text, ActivityIndicator, Dimensions } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { LineChart, BarChart } from "react-native-chart-kit";

export default function DesempenhoScreen() {
  const [dashboard, setDashboard] = useState(null);
  const [crescimento, setCrescimento] = useState({});
  const isFocused = useIsFocused();
  const screenWidth = Dimensions.get("window").width - 20;

  const carregarDados = async () => {
    try {
      const resFaturamento = await fetch("https://asc-production.up.railway.app/api/faturamento");
      const dataFaturamento = await resFaturamento.json();
      setDashboard(dataFaturamento);

      const resCrescimento = await fetch("https://asc-production.up.railway.app/api/crescimento-anos");
      const dataCrescimento = await resCrescimento.json();
      setCrescimento(dataCrescimento);
    } catch (err) {
      console.error("Erro ao carregar dashboard:", err);
    }
  };

  useEffect(() => {
    if (isFocused) carregarDados();
  }, [isFocused]);

  if (!dashboard) {
    return <ActivityIndicator size="large" color="#000" style={{ marginTop: 50 }} />;
  }

  // --- Faturamento mensal com meses abreviados ---
  const meses = dashboard?.mensal?.map(item => {
    const date = new Date(item.mes + "-01"); // cria Date a partir de "YYYY-MM"
    if (isNaN(date)) return item.mes;
    return date.toLocaleString('pt-BR', { month: 'short' }).toUpperCase(); // JAN, FEV...
  }) || [];
  const valores = dashboard?.mensal?.map(item => parseFloat(item.valor_total.toFixed(2))) || [];

  // --- Produtos mais vendidos ---
  const nomesProdutos = dashboard?.produtos?.map(p => p.nome) || [];
  const quantidades = dashboard?.produtos?.map(p => p.quantidade) || [];

  // --- Crescimento anual 2022, 2023, 2024 ---
  const anos = ["2022", "2023", "2024"];
  const dadosCrescimento = anos.map(ano => {
    const dados = crescimento[ano] || { meses: [], valores: [] };
    const mesesAbrev = dados.meses.map(m => {
      const date = new Date(m + "-01");
      if (isNaN(date)) return m;
      return date.toLocaleString('pt-BR', { month: 'short' }).toUpperCase();
    });
    const valoresFix = dados.valores.map(v => parseFloat(v.toFixed(2)));
    return {
      ano,
      meses: mesesAbrev,
      valores: valoresFix
    };
  });

  return (
    <ScrollView style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>📊 Dashboard</Text>
      <Text>💵 Faturamento Anual: R$ {dashboard.anual.toFixed(2)}</Text>

      {/* Faturamento Mensal */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>📅 Faturamento Mensal</Text>
      <BarChart
        data={{ labels: meses, datasets: [{ data: valores }] }}
        width={screenWidth}
        height={260}
        yAxisLabel="R$"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#d4fc79",
          backgroundGradientTo: "#96e6a1",
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
        }}
        showValuesOnTopOfBars
        fromZero
        style={{ marginVertical: 8, borderRadius: 16, elevation: 3 }}
      />

      {/* Produtos Mais Vendidos */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>📦 Produtos Mais Vendidos</Text>
      <LineChart
        data={{ labels: nomesProdutos, datasets: [{ data: quantidades }] }}
        width={screenWidth}
        height={260}
        yAxisSuffix="u"
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#89f7fe",
          backgroundGradientTo: "#66a6ff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          propsForDots: { r: "6", strokeWidth: "2", stroke: "#000" },
        }}
        bezier
        style={{ marginVertical: 8, borderRadius: 16, elevation: 3 }}
      />

      {/* Crescimento Anual 2022, 2023, 2024 */}
      {dadosCrescimento.map(({ ano, meses, valores }) => (
        <React.Fragment key={ano}>
          <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
            📈 Crescimento {ano}
          </Text>
          <LineChart
            data={{ labels: meses, datasets: [{ data: valores }] }}
            width={screenWidth}
            height={260}
            yAxisLabel="R$"
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#fbd786",
              backgroundGradientTo: "#f7797d",
              decimalPlaces: 2,
              color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              propsForDots: { r: "6", strokeWidth: "2", stroke: "#000" },
            }}
            bezier
            style={{ marginVertical: 8, borderRadius: 16, elevation: 3 }}
          />
        </React.Fragment>
      ))}
    </ScrollView>
  );
}
