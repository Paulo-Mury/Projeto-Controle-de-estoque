import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useCart } from "../Context/CartContext";

export default function CartBar({ onPress }) {
  const { getTotalItems, getTotalPrice } = useCart();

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
    padding: 15,
    alignItems: "center",
  },
  text: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
});
