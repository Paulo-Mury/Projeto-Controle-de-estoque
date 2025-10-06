import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Button,
  Modal,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function Home() {
  const [produtos, setProdutos] = useState([]); // 1) estado da lista
  const [modalVisible, setModalVisible] = useState(false);
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const flatListRef = useRef(null);

  // 2) função de cadastro
  const cadastrarProduto = () => {
    if (!nome.trim() || !quantidade.trim() || !preco.trim()) {
      Alert.alert("Aviso", "Preencha todos os campos.");
      return;
    }

    const novoProduto = {
      id: Date.now(), // id simples e único
      nome: nome.trim(),
      quantidade: Number(quantidade),
      // aceita vírgula como decimal (ex: "12,50")
      preco: Number(preco.replace(",", ".")),
      imagem: require("../../assests/controle.png"), // troque conforme necessário
    };

    setProdutos((prev) => [...prev, novoProduto]);
    setModalVisible(false);
    setNome("");
    setQuantidade("");
    setPreco("");

    // opcional: rolar até o final para ver o item adicionado
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const removerProduto = (id) => {
    Alert.alert("Remover", "Deseja remover este produto?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: () => setProdutos(prev => prev.filter(p => p.id !== id)) },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Image source={item.imagem} style={styles.imagem} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text>Qtd: {item.quantidade}</Text>
        <Text>R$ {Number(item.preco).toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.deleteBtn} onPress={() => removerProduto(item.id)}>
        <Text style={styles.deleteText}>Remover</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Botão acima da lista */}
      <Button title="Cadastrar Produto" onPress={() => setModalVisible(true)} />

      {/* Lista embaixo do botão */}
      <FlatList
        ref={flatListRef}
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={produtos.length ? styles.listContainer : styles.emptyContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum produto cadastrado</Text>}
      />

      {/* Modal para cadastrar */}
      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <View style={styles.modal}>
          <Text style={styles.titulo}>Cadastrar Produto</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome do produto"
            value={nome}
            onChangeText={setNome}
          />
          <TextInput
            style={styles.input}
            placeholder="Quantidade"
            value={quantidade}
            onChangeText={setQuantidade}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Preço (ex: 12.50 ou 12,50)"
            value={preco}
            onChangeText={setPreco}
            keyboardType="numeric"
          />

          <Button title="Salvar" onPress={cadastrarProduto} />
          <View style={{ height: 8 }} />
          <Button title="Cancelar" color="red" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  listContainer: {
    paddingTop: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    marginTop: 20,
    fontSize: 16,
    color: "#666",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: "#f4f4f4",
  },
  imagem: {
    width: 64,
    height: 64,
    borderRadius: 6,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  nome: {
    fontWeight: "bold",
    fontSize: 16,
  },
  deleteBtn: {
    backgroundColor: "#e74c3c",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  deleteText: {
    color: "#fff",
  },
  modal: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 16,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 12,
    padding: 10,
    borderRadius: 6,
  },
});
