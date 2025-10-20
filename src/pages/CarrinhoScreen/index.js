import React from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { useCart } from "../../Context/CartContext";

export default function CarrinhoScreen() {
  const { cart, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.imagem} style={styles.imagem} />
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text>Quantidade: {item.quantidade}</Text>
              <Text>Preço unitário: R$ {item.preco.toFixed(2)}</Text>
              <Text>Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}</Text>
            </View>
          </View>
        )}
      />

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total: R$ {getTotalPrice().toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16 
  },
  emptyContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  emptyText: { 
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
    marginLeft: 12, 
    flex: 1 
  },
  nome: { 
    fontWeight: "bold", 
    fontSize: 16, 
    marginBottom: 4 
  },
  totalContainer: {
    padding: 15,
    backgroundColor: "#285ceb",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  totalText: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 18 
  },
});
