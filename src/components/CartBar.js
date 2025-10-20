import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useCart } from "../Context/CartContext";

export default function CartBar({ onPress }) {
  const { getTotalItems, getTotalPrice } = useCart();
  
  if (getTotalItems() === 0) return null; // Não mostra se o carrinho estiver vazio

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.text}>
        🛒 {getTotalItems()} itens - R$ {getTotalPrice().toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#285ceb",
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 16,
    alignItems: "center",
  },
  text: { 
    color: "#fff", 
    fontWeight: "bold", 
    fontSize: 16 
  },
});
