import React, { useContext, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { ProdutosContext } from '../../Context/ProdutosContext';
import { VendasContext } from '../../Context/Vendascontext';
import { BarChart, LineChart } from 'react-native-chart-kit';

export default function DesempenhoScreen() {
  const { produtos } = useContext(ProdutosContext);
  const { vendas } = useContext(VendasContext);
  const screenWidth = Dimensions.get('window').width - 20;

  const desempenho = useMemo(() => {
    if (!vendas || vendas.length === 0) return null;

    // --- agrupar vendas ---
    const vendasPorProduto = {};
    const vendasPorMes = Array(12).fill(0);
    let faturamentoTotal = 0;

    vendas.forEach(venda => {
      const { produtoId, quantidade, valorTotal, data } = venda;

      // Produto
      if (!vendasPorProduto[produtoId]) vendasPorProduto[produtoId] = 0;
      vendasPorProduto[produtoId] += quantidade;

      // Faturamento mensal
      const mes = new Date(data).getMonth();
      vendasPorMes[mes] += valorTotal;

      faturamentoTotal += valorTotal;
    });

    // Produto mais e menos vendido
    const produtoMaisVendidoId = Object.keys(vendasPorProduto)
      .reduce((a, b) => vendasPorProduto[a] > vendasPorProduto[b] ? a : b);
    const produtoMenosVendidoId = Object.keys(vendasPorProduto)
      .reduce((a, b) => vendasPorProduto[a] < vendasPorProduto[b] ? a : b);

    const produtoMaisVendido = produtos.find(p => p.id === produtoMaisVendidoId);
    const produtoMenosVendido = produtos.find(p => p.id === produtoMenosVendidoId);

    return {
      vendasPorProduto,
      vendasPorMes,
      faturamentoTotal,
      produtoMaisVendido,
      produtoMenosVendido,
    };
  }, [vendas, produtos]);

  if (!desempenho) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Nenhuma venda registrada ainda.</Text>
      </View>
    );
  }

  const nomesProdutos = produtos.map(p => p.nome);
  const quantidades = produtos.map(p => desempenho.vendasPorProduto[p.id] || 0);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>📊 Desempenho da Empresa</Text>

      <View style={styles.card}>
        <Text style={styles.label}>💰 Faturamento Total do Ano:</Text>
        <Text style={styles.valor}>R$ {desempenho.faturamentoTotal.toFixed(2)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>🏆 Produto mais vendido:</Text>
        <Text style={styles.valor}>{desempenho.produtoMaisVendido?.nome}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>📉 Produto menos vendido:</Text>
        <Text style={styles.valor}>{desempenho.produtoMenosVendido?.nome}</Text>
      </View>

      <Text style={styles.subtitulo}>📦 Vendas por Produto</Text>
      <BarChart
        data={{
          labels: nomesProdutos,
          datasets: [{ data: quantidades }],
        }}
        width={screenWidth}
        height={250}
        fromZero
        chartConfig={chartConfig}
        style={styles.grafico}
      />

      <Text style={styles.subtitulo}>📆 Faturamento Mensal (R$)</Text>
      <LineChart
        data={{
          labels: ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'],
          datasets: [{ data: desempenho.vendasPorMes }],
        }}
        width={screenWidth}
        height={250}
        yAxisLabel="R$ "
        chartConfig={chartConfig}
        bezier
        style={styles.grafico}
      />
    </ScrollView>
  );
}

const chartConfig = {
  backgroundColor: '#fff',
  backgroundGradientFrom: '#f2f2f2',
  backgroundGradientTo: '#e6e6e6',
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(0, 100, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  propsForDots: {
    r: '5',
    strokeWidth: '2',
    stroke: '#0066ff',
  },
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  subtitulo: { fontSize: 18, fontWeight: '600', marginTop: 25, marginBottom: 10 },
  card: {
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  label: { fontSize: 16, color: '#444' },
  valor: { fontSize: 18, fontWeight: '600', marginTop: 5 },
  grafico: { borderRadius: 10 },
  text: { textAlign: 'center', marginTop: 50, fontSize: 16 },
});
