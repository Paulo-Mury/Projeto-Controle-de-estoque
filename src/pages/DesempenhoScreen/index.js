import React, { useEffect, useState } from "react";
import { ScrollView, Text, ActivityIndicator, Dimensions, Alert } from "react-native";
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

  const formatarMoeda = (valor) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const abreviarMes = (mesStr) => {
    if (!mesStr) return "";
    const date = new Date(mesStr);
    return date.toLocaleString("pt-BR", { month: "short" }).toUpperCase();
  };

  // Faturamento mensal
  const meses = dashboard?.mensal?.map(item => abreviarMes(item.mes)) || [];
  const valores = dashboard?.mensal?.map(item => Number(item.valor_total.toFixed(2))) || [];

  // Produtos mais vendidos
  const nomesProdutos = dashboard?.produtos?.map(p => p.nome) || [];
  const quantidades = dashboard?.produtos?.map(p => p.quantidade) || [];

  // Crescimento anual
  const anos = ["2022", "2023", "2024"];
  const dadosCrescimento = anos.map(ano => {
    const dados = crescimento[ano] || { meses: [], valores: [] };
    const mesesAno = dados.meses?.map(m => abreviarMes(m)) || [];
    const valoresAno = (dados.valores || []).map(v => Number(v.toFixed(2)));
    return { ano, meses: mesesAno, valores: valoresAno };
  });

  // Função para mostrar tooltip ao clicar
  const handleDataPointClick = (value, label) => {
    Alert.alert(label, formatarMoeda(value));
  };

  return (
    <ScrollView style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>📊 Dashboard</Text>
      <Text>💵 Faturamento Anual: {formatarMoeda(dashboard.anual)}</Text>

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
        onDataPointClick={({ value, index }) => handleDataPointClick(value, meses[index])}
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
        onDataPointClick={({ value, index }) => handleDataPointClick(value, nomesProdutos[index])}
      />

      {/* Crescimento Anual */}
      {dadosCrescimento.map(({ ano, meses, valores }) => (
        <React.Fragment key={ano}>
          <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>📈 Crescimento {ano}</Text>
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
            onDataPointClick={({ value, index }) => handleDataPointClick(value, meses[index])}
          />
        </React.Fragment>
      ))}
    </ScrollView>
  );
}
