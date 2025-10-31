import React, { createContext, useContext, useState } from "react";
import { Button } from 'react-native';
import { VendasContext } from '../Context/Vendascontext';
import { ProdutosContext } from '../Context/ProdutosContext';

const CartContext = createContext();


export default function ExemploVenda() {
  const { registrarVenda } = useContext(VendasContext);
  const { produtos } = useContext(ProdutosContext);

  const venderProduto = () => {
    const produto = produtos[0]; // exemplo: o primeiro produto
    const funcionario = 'João Silva';

    registrarVenda(produto.id, 3, produto.preco, funcionario);
    alert('Venda registrada!');
  };

  return <Button title="Registrar Venda" onPress={venderProduto} />;
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantidade: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const getTotalItems = () => cart.reduce((sum, i) => sum + i.quantidade, 0);
  const getTotalPrice = () => cart.reduce((sum, i) => sum + i.preco * i.quantidade, 0);
  const clearCart = () => {
    setCart([]);
  };
  
  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, getTotalItems, getTotalPrice, clearCart, }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
