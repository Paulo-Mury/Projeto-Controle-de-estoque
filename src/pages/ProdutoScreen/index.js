import React, { useState, useRef } from "react";
import { View, Text, Button, Modal, TextInput,
  FlatList, TouchableOpacity, Image, StyleSheet, Alert } from "react-native";
import { useProdutos } from "../../Context/ProdutosContext";

export default function ProdutoScreen() {
  const { produtos, adicionarProduto, removerProduto, atualizarQuantidade } = useProdutos();
  const [modalVisible, setModalVisible] = useState(false);
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const flatListRef = useRef(null);

  const handleSalvar = () => {
    if (!nome || !quantidade || !preco) {
      Alert.alert("Preencha todos os campos!");
      return;
    }

    const quantidadeNumber = parseInt(quantidade);
    const precoNumber = parseFloat(preco.replace(",", "."));

    if (isNaN(quantidadeNumber) || isNaN(precoNumber)) {
      Alert.alert("Quantidade ou preço inválido!");
      return;
    }

    adicionarProduto(nome, quantidadeNumber, precoNumber);
    setModalVisible(false);
    setNome("");
    setQuantidade("");
    setPreco("");
  };

  return (
    <View style={styles.container}>
      <Button title="Cadastrar Produto" onPress={() => setModalVisible(true)} />

      <FlatList
        ref={flatListRef}
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.imagem} style={styles.imagem} />
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
                <TouchableOpacity
                  style={styles.qtdBtn}
                  onPress={() => atualizarQuantidade(item.id, item.quantidade - 1)}
                >
                  <Text style={styles.qtdText}>-</Text>
                </TouchableOpacity>
                <TextInput
                  style={styles.qtdInput}
                  keyboardType="numeric"
                  value={item.quantidade.toString()}
                  onChangeText={(valor) => {
                    const numero = parseInt(valor.replace(/[^0-9]/g, "")) || 0;
                    atualizarQuantidade(item.id, numero);
                  }}
                />
                <TouchableOpacity
                  style={styles.qtdBtn}
                  onPress={() => atualizarQuantidade(item.id, item.quantidade + 1)}
                >
                  <Text style={styles.qtdText}>+</Text>
                </TouchableOpacity>
              </View>
              <Text>R$ {Number(item.preco ?? 0).toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => Alert.alert("Remover", "Deseja remover?", [
                { text: "Cancelar", style: "cancel" },
                { text: "Remover", style: "destructive", onPress: () => removerProduto(item.id) }
              ])}
            >
              <Text style={styles.deleteText}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.titulo}>Cadastrar Produto</Text>
          <TextInput
            style={styles.input}
            placeholder="Produto"
            placeholderTextColor="#807e7eff"
            value={nome}
            onChangeText={setNome}
          />
          <TextInput
            style={styles.input}
            placeholder="Quantidade"
            placeholderTextColor="#807e7eff"
            value={quantidade}
            onChangeText={setQuantidade}
            keyboardType="numeric"
          />
          <TextInput
            style={styles.input}
            placeholder="Preço"
            placeholderTextColor="#807e7eff"
            value={preco}
            onChangeText={setPreco}
            keyboardType="numeric"
          />
          <Button title="Salvar" onPress={handleSalvar} />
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
    paddingLeft: 6,
    paddingRight:6 
  },
  item: { 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 10,
    marginBottom: 5,
    borderRadius: 8, 
    backgroundColor: "#e0e0e0ff" 
  },
  imagem: { 
    width: 64, 
    height: 64, 
    borderRadius: 8 
  },
  info: { 
    flex: 1, 
    marginLeft: 12 
  },
  nome: { 
    fontWeight: "bold", 
    fontSize: 16, 
    color:"black" 
  },
  deleteBtn: { 
    backgroundColor: "#e74c3c", 
    padding: 6, 
    borderRadius: 6 
  },
  deleteText: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
  modal: { 
    flex: 1, 
    padding: 20, 
    justifyContent: "center" 
  },
  titulo: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 12, 
    textAlign: "center" 
  },
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 6, 
    color:"black" 
  },
  qtdBtn: { 
    backgroundColor: "#3498db", 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 4, 
    marginHorizontal: 4 
  },
  qtdText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 16 
  },
  qtdLabel: { 
    fontSize: 16, 
    fontWeight: "bold", 
    marginHorizontal: 4 
  },
});