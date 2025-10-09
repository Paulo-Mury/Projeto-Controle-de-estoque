import React from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { useProdutos } from "../../Context/ProdutosContext";

export default function HomeScreen() {
  // estado para cada produto
  const [quantidades, setQuantidades] = useState({
    portao: 0,
    dome: 0,
    camera: 0,
    dvr32: 0,
  });

  // funções para incrementar e decrementar
  const adicionar = (produto) => {
    setQuantidades({ ...quantidades, [produto]: quantidades[produto] + 1 });
  };

  const remover = (produto) => {
    setQuantidades({ ...quantidades, [produto]: Math.max(0, quantidades[produto] - 1) });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Produto 1 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/controle.png')} />
        <Text style={styles.textc}>Controle</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('portao')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.portao}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('portao')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 2 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/camdome.png')} />
        <Text style={styles.textc}>Câmera</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('dome')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dome}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('dome')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 3 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/camera.jpg')} />
        <Text style={styles.textc}>Câmera</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('camera')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.camera}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('camera')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 4 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/dvr32.webp')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 5 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/motordeslizante.png')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 6 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/motorpivotante.png')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Produto 7 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/motorbasculante.webp')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

       {/* Produto 7 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/dvr8.webp')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
       
       {/* Produto 7 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/dvr16.png')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 7 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/tdmi.webp')} />
        <Text style={styles.textc}>DVR 32</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('cvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('cvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>



    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  empty: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#666" },
  item: {
    flexDirection: "row",
    backgroundColor: "#f4f4f4",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  imagem: { width: 64, height: 64, borderRadius: 8 },
  info: { marginLeft: 12 },
  nome: { fontWeight: "bold", fontSize: 16 },
});
