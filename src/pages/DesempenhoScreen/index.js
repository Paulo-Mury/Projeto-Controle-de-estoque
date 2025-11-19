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

  // Função para abreviar meses
  const abreviarMes = (mesStr) => {
    if (!mesStr) return "";
    const [ano, mes] = mesStr.split("-"); // "2023-01"
    const meses = ["JAN","FEV","MAR","ABR","MAI","JUN","JUL","AGO","SET","OUT","NOV","DEZ"];
    const indice = parseInt(mes, 10) - 1;
    return meses[indice] || "";
  };

  // Função para formatar valores em R$
  const formatarValor = (valor) => {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  // Faturamento mensal
  const meses = dashboard?.mensal?.map(item => abreviarMes(item.mes)) || [];
  const valores = dashboard?.mensal?.map(item => item.valor_total) || [];

  // Produtos mais vendidos
  const nomesProdutos = dashboard?.produtos?.map(p => p.nome) || [];
  const quantidades = dashboard?.produtos?.map(p => p.quantidade) || [];

  // Crescimento anual por ano
  const anos = ["2022", "2023", "2024"];
  const dadosCrescimento = anos.map(ano => {
    const dados = crescimento[ano] || { meses: [], valores: [] };
    return {
      ano,
      meses: (dados.meses || []).map(m => abreviarMes(m)),
      valores: dados.valores || []
    };
  });

  return (
    <ScrollView style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>📊 Dashboard</Text>
      <Text>💵 Faturamento Anual: {formatarValor(dashboard.anual)}</Text>

      {/* Faturamento Mensal */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>📅 Faturamento Mensal</Text>
      <BarChart
        data={{ labels: meses, datasets: [{ data: valores }] }}
        width={screenWidth}
        height={260}
        yAxisLabel="R$ "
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
            yAxisLabel="R$ "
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
