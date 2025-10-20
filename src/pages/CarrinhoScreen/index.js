import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useCart } from "../../Context/CartContext";

export default function CarrinhoScreen() {
  const { cart, addToCart, removeFromCart, getTotalPrice } = useCart();

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <Text style={styles.empty}>Carrinho vazio</Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Image source={item.imagem} style={styles.imagem} />
              <View style={styles.info}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text>Qtd: {item.quantidade}</Text>
                <Text>R$ {item.preco.toFixed(2)}</Text>
              </View>
              <View style={styles.buttons}>
                <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.remove}>➖</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => addToCart(item)}>
                  <Text style={styles.add}>➕</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      <Text style={styles.total}>Total: R$ {getTotalPrice().toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { flex: 1, 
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
    marginBottom: 10,
    alignItems: "center",
    backgroundColor: "#f4f4f4",
    padding: 10,
    borderRadius: 8,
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
    fontSize: 16 
  },
  buttons: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  remove: { 
    fontSize: 20, 
    color: "#ff4d4d", 
    marginHorizontal: 5 
  },
  add: { 
    fontSize: 20, 
    color: "#4caf50",
    marginHorizontal: 5 
  },
  total: { 
    fontSize: 18, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginTop: 20 
  },
});
