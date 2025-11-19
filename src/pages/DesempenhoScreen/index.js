import React, { useEffect, useState } from "react";
import { ScrollView, Text, ActivityIndicator, Dimensions, Alert, TouchableOpacity } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { LineChart, BarChart } from "react-native-chart-kit";

export default function DesempenhoScreen() {
  const [dashboard, setDashboard] = useState(null);
  const [crescimento, setCrescimento] = useState({});
  const [mostrarTodos, setMostrarTodos] = useState(false);
  const isFocused = useIsFocused();
  const screenWidth = Dimensions.get("window").width - 20;
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, label: "", value: "" });

  const carregarDados = async () => {
    try {
      const resFaturamento = await fetch(
        "https://asc-production.up.railway.app/api/faturamento"
      );
      const dataFaturamento = await resFaturamento.json();
      setDashboard(dataFaturamento);

      const resCrescimento = await fetch(
        "https://asc-production.up.railway.app/api/crescimento-anos"
      );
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
    return (
      <ActivityIndicator size="large" color="#000" style={{ marginTop: 50 }} />
    );
  }

  // --- Funções utilitárias ---
  const valorSeguro = (v, casas = 2) => {
    const n = Number(v);
    return isFinite(n) ? parseFloat(n.toFixed(casas)) : 0;
  };

  const labelSeguro = (l) => (l ? String(l) : "N/A");

  const formatarValor = (v) =>
    Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2 });

  // --- Faturamento Mensal ---
  const meses = (dashboard?.mensal || []).map((item) => {
    const date = new Date(item.mes + "-01");
    if (isNaN(date)) return labelSeguro(item.mes);
    return date.toLocaleString("pt-BR", { month: "short" }).toUpperCase();
  });
  const valores = (dashboard?.mensal || []).map((item) =>
    valorSeguro(item.valor_total)
  );

  // --- Produtos mais vendidos ---
  const nomesProdutos = (dashboard?.produtos || []).map((p) =>
    labelSeguro(p.nome)
  );
  const quantidades = (dashboard?.produtos || []).map((p) =>
    valorSeguro(p.quantidade, 0)
  );

  // --- Crescimento anual ---
  const anos = ["2022", "2023", "2024"];
  const dadosCrescimento = anos.map((ano) => {
    const dados = crescimento[ano] || { meses: [], valores: [] };
    const mesesAbrev = (dados.meses || []).map((m) => {
      const date = new Date(m + "-01");
      if (isNaN(date)) return labelSeguro(m);
      return date.toLocaleString("pt-BR", { month: "short" }).toUpperCase();
    });
    const valoresFix = (dados.valores || []).map((v) => valorSeguro(v));
    if (mesesAbrev.length === 0) mesesAbrev.push("SEM DADOS");
    if (valoresFix.length === 0) valoresFix.push(0);
    return { ano, meses: mesesAbrev, valores: valoresFix };
  });

  return (
    <ScrollView style={{ flex: 1, padding: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        📊 Dashboard
      </Text>

      <Text>
        💵 Faturamento Anual: R$ {formatarValor(valorSeguro(dashboard.anual))}
      </Text>

      {/* Faturamento Mensal */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
        📅 Faturamento Mensal
      </Text>
      <BarChart
        data={{ labels: meses, datasets: [{ data: valores }] }}
        width={screenWidth}
        height={260}
        yAxisLabel="R$ "
        fromZero
        style={{
          marginVertical: 8,
          borderRadius: 16,
          elevation: 3,
          paddingLeft: 15,
        }}
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#d4fc79",
          backgroundGradientTo: "#96e6a1",
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          formatYLabel: (y) =>
            Number(y).toLocaleString("pt-BR", { minimumFractionDigits: 2 }),
        }}
        onDataPointClick={(data) => {
          Alert.alert(
            `${meses[data.index]}`,
            `R$ ${valores[data.index].toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
          );
        }}
      />

      {/* Botão Ver Todos */}
      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: "#4CAF50",
          padding: 10,
          borderRadius: 8,
          alignItems: "center",
        }}
        onPress={() => setMostrarTodos(!mostrarTodos)}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          {mostrarTodos ? "Ocultar" : "Ver Todos"}
        </Text>
      </TouchableOpacity>

      {/* Gráficos adicionais */}
      {mostrarTodos && (
        <>
          {/* Produtos Mais Vendidos */}
          <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
            📦 Produtos Mais Vendidos
          </Text>
          <LineChart
            data={{ labels: nomesProdutos, datasets: [{ data: quantidades }] }}
            width={screenWidth}
            height={260}
            yAxisSuffix=" u"
            fromZero
            bezier
            style={{
              marginVertical: 8,
              borderRadius: 16,
              elevation: 3,
              paddingLeft: 15,
            }}
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#89f7fe",
              backgroundGradientTo: "#66a6ff",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
              propsForDots: { r: "6", strokeWidth: "2", stroke: "#ff0000", fill: "#fff" },
            }}
            onDataPointClick={(data) => {
              Alert.alert(
                `${nomesProdutos[data.index]}`,
                `${quantidades[data.index].toLocaleString("pt-BR", { maximumFractionDigits: 0 })} unidades`
              );
            }}
          />

          {/* Crescimento Anual */}
          {dadosCrescimento.map(({ ano, meses, valores }) => (
            <React.Fragment key={ano}>
              <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
                📈 Faturamento {ano}
              </Text>
              <LineChart
                data={{ labels: meses, datasets: [{ data: valores }] }}
                width={screenWidth}
                height={260}
                yAxisLabel="R$ "
                fromZero
                bezier
                style={{
                  marginVertical: 2,
                  borderRadius: 10,
                  elevation: 3,
                  paddingLeft: 15,
                }}
                chartConfig={{
                  backgroundColor: "#fff",
                  backgroundGradientFrom: "#fbd786",
                  backgroundGradientTo: "#f7797d",
                  decimalPlaces: 2,
                  color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
                  propsForDots: { r: "5", strokeWidth: "2", stroke: "#000", fill: "#fff" },
                  formatYLabel: (y) =>
                    Number(y).toLocaleString("pt-BR", { minimumFractionDigits: 2 }),
                }}
                onDataPointClick={(data) => {
                  Alert.alert(
                    `${meses[data.index]}`,
                    `R$ ${valores[data.index].toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
                  );
                }}
              />
            </React.Fragment>
          ))}
        </>
      )}
    </ScrollView>
  );
}
