import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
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
              <TouchableOpacity style={styles.but}
                      onPress={ () => navigation.navigate('carrinho')}
                    >
                      <Text style={styles.carrinho}>🛒</Text>
              </TouchableOpacity>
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
    padding: 16, 
  },
  empty: { 
    textAlign: "center",
    marginTop: 50, 
    fontSize: 16, 
    color: "#666", 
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
    borderRadius: 8,
  },
  info: { 
    marginLeft: 12,
    justifyContent: "center",
  },
  nome: { 
    fontWeight: "bold", 
    fontSize: 16,
  },
  carrinho:{
   color:'#eae9f1ff',
   fontSize: 18,
   marginLeft: 2,
  },
  but:{
   backgroundColor:'#285ceb',
   borderRadius: 5,
   alignItems: "center",
   marginLeft: 150,
   textAlign: "center",
   padding: 15,
  },
});
