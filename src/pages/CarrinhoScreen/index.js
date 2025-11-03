import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useCart } from "../../Context/CartContext";
import { useProdutos } from "../../Context/ProdutosContext";

export default function CarrinhoScreen() {
  const { cart, addToCart, removeFromCart, getTotalPrice, clearCart } = useCart();
  const { carregarProdutos } = useProdutos(); // <-- aqui

  const confirmarCompra = async () => {
    if (cart.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione produtos antes de confirmar a compra.");
      return;
    }

    Alert.alert(
      "Confirmar compra",
      "Deseja realmente finalizar a compra?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Confirmar",
          onPress: async () => {
            try {
              const response = await fetch("https://asc-production.up.railway.app/vendas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  itens: cart.map((item) => ({
                    id: item.id,
                    quantidade: item.quantidade,
                  })),
                }),
              });

              const data = await response.json();

              if (response.ok) {
                Alert.alert("✅ Sucesso", "Compra confirmada com sucesso!");
                clearCart(); // limpa o carrinho
                await carregarProdutos(); // <-- atualiza o estoque
              } else {
                Alert.alert("❌ Erro", data.error || "Falha ao confirmar compra.");
              }
            } catch (error) {
              console.error(error);
              Alert.alert("Erro de conexão", "Não foi possível conectar ao servidor.");
            }
          },
        },
      ]
    );
  };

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

      {cart.length > 0 && (
        <TouchableOpacity style={styles.botaoConfirmar} onPress={confirmarCompra}>
          <Text style={styles.total}>Total: R$ {getTotalPrice().toFixed(2)}</Text>
        </TouchableOpacity>
      )}

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingLeft: 6,
    paddingRight: 6,
  },
  empty: { 
    textAlign: "center", 
    marginTop: 50, 
    fontSize: 16, 
    fontWeight: "bold",
    color: "#666" 
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e0e0e0ff",
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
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
    marginHorizontal: 5 
  },
  add: { 
    fontSize: 20,
    marginHorizontal: 5 
  },
  botaoConfirmar: {
    bottom:100,
  },

  total: { 
    fontSize: 18, 
    fontWeight: "bold", 
    textAlign: "center",
    position: "absolute",
    padding: 25,
    left: 0,
    right: 0,
    color: "#fff",
    backgroundColor: "#517da1ff",
    borderRadius:50,
  },
});
