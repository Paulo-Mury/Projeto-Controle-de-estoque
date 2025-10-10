import React from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { useProdutos } from "../../Context/ProdutosContext";

export default function HomeScreen() {
  const { produtos } = useProdutos();

  return (
    <View style={styles.container}>
      {produtos.length === 0 ? (
        <Text style={styles.empty}>Nenhum produto cadastrado.</Text>
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Image source={item.imagem} style={styles.imagem} />
              <View style={styles.info}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text>Qtd: {item.quantidade}</Text>
                <Text>R$ {item.preco.toFixed(2)}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16 
  },
  empty: { 
    textAlign: "center",
    marginTop: 50, 
    fontSize: 16, 
    color: "#666" 
  },
  item: {
    flexDirection: "row",
    backgroundColor: "#f4f4f4",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  imagem: { 
    width: 64, 
    height: 64, 
    borderRadius: 8 
  },
  info: { 
    marginLeft: 12 
  },
  nome: { 
    fontWeight: "bold", 
    fontSize: 16 
  },
});
