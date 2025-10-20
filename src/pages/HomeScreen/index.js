import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useProdutos } from "../../Context/ProdutosContext";
import { useCart } from "../../Context/CartContext";
import CartBar from "../../components/CartBar";

export default function HomeScreen({ navigation }) {
  const { produtos } = useProdutos();
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      {/* FlatList ocupa a parte superior */}
      {produtos.length === 0 ? (
        <Text style={styles.empty}>Nenhum produto cadastrado.</Text>
      ) : (
        <FlatList
          contentContainerStyle={{ paddingBottom: 80 }} // deixa espaço para o rodapé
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

              <TouchableOpacity
                style={styles.but}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.carrinho}>🛒</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {/* Rodapé fixo */}
      <View style={styles.cartBarWrapper}>
        <CartBar onPress={() => navigation.navigate("carrinho")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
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
    marginHorizontal: 16,
  },
  imagem: { 
    width: 64, 
    height: 64, 
    borderRadius: 8 
  },
  info: { 
    marginLeft: 12, 
    justifyContent: "center" 
  },
  nome: { 
    fontWeight: "bold", 
    fontSize: 16 
  },
  but: {
    backgroundColor: "#285ceb",
    borderRadius: 5,
    alignItems: "center",
    marginLeft: "auto",
    padding: 15,
  },
  carrinho: { 
    fontSize: 18, 
    color: "#fff" 
  },
  cartBarWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
});
