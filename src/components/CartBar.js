import React from "react";
import {Text, TouchableOpacity, StyleSheet } from "react-native";
import { useCart } from "../Context/CartContext";

export default function CartBar({ onPress }) {
  const { getTotalItems, getTotalPrice } = useCart();

 if (getTotalItems() === 0) return null; // Não mostra se o carrinho estiver vazio
 
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.text}>
        🛒 {getTotalItems()} itens | R$ {getTotalPrice().toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#285ceb", // Azul escolhido
    padding: 25,
    alignItems: "center",
  },
  text: { 
    color: "#fff", 
    fontSize: 15,
    fontWeight: "bold" 
  },
});
