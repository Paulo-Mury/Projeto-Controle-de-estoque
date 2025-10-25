import axios from 'axios';
import { useContext } from 'react';
import { VendasContext } from '../Context/VendasContext';

export default function EnviarAnalise() {
  const { vendas } = useContext(VendasContext);

  const enviarParaPython = async () => {
    try {
      const resposta = await axios.post('http://192.168.1.20:5000/analise', {
        vendas: vendas
      });

      console.log('Análise recebida:', resposta.data);

      alert(
        `Faturamento: R$ ${resposta.data.faturamento_total}\n` +
        `Top produto: ${resposta.data.produto_mais_vendido}\n` +
        `Funcionário destaque: ${resposta.data.funcionario_top}`
      );
    } catch (error) {
      console.error('Erro ao conectar com Python:', error);
    }
  };

  return (
    <Button title="Analisar no Python" onPress={enviarParaPython} />
  );
}