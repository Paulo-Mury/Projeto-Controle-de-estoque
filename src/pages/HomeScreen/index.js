import React, { useState } from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  // estado para cada produto
  const [quantidades, setQuantidades] = useState({
    portao: 0,
    dome: 0,
    camera: 0,
    dvr32: 0,
    motordelizante: 0,
    motorpivotante: 0,
    dvr8: 0,
    motorbasculante: 0,
    dvr16: 0,
    tdmi: 0,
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
          <TouchableOpacity style={styles.botao} onPress={() => remover('dvr32')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr32}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('dvr32')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 5 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/motordeslizante.png')} />
        <Text style={styles.textc}>Motor Desl</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('motordelizante')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.motordelizante}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('motordelizante')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 6 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/motorpivotante.png')} />
        <Text style={styles.textc}>Motor Pivotante</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('motorpivotante')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.motorpivotante}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('motorpivotante')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Produto 7 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/motorbasculante.webp')} />
        <Text style={styles.textc}>Motor Basculante</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('motorbasculante')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.motorbasculante}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('motorbasculante')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

       {/* Produto 8 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/dvr8.webp')} />
        <Text style={styles.textc}>DVR 8</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('dvr8')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr8}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('dvr8')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
       
       {/* Produto 9 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/dvr16.png')} />
        <Text style={styles.textc}>DVR 16</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('dvr16')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.dvr16}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('dvr16')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Produto 10 */}
      <View style={styles.containerProdutos}>
        <Image style={styles.controle} source={require('../../assets/tdmi.webp')} />
        <Text style={styles.textc}>TDMI</Text>
        <Text style={styles.Preco}>R$70,00</Text>

        <View style={styles.Remover_Adicionar}>
          <TouchableOpacity style={styles.botao} onPress={() => remover('tdmi')}>
            <Text style={styles.botaoTexto}>-</Text>
          </TouchableOpacity>

          <Text style={styles.quantidade}>{quantidades.tdmi}</Text>

          <TouchableOpacity style={styles.botao} onPress={() => adicionar('tdmi')}>
            <Text style={styles.botaoTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>



    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fcfcff' },

  containerProdutos: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    width: '97%',
    height: 80,
    marginTop: 10,
    alignSelf: 'center',
    borderRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  controle: { 
    width: 70, 
    height: 70, 
    borderRadius: 5, 
    backgroundColor: '#e2e2e2ff' 
  },
  textc: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    alignSelf: 'center',
    justifyContent: 'center',
  },
  Preco: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#063834ff', 
    alignSelf: 'center' 
  },
  Remover_Adicionar: {
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  botao: {
    backgroundColor: '#2196F3',
    borderRadius: 5,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  botaoTexto: { 
    color: '#fff', 
    fontSize: 12, 
    fontWeight: 'bold',
    marginLeft: 3,
    marginRight: 3,
  },
  quantidade: { 
    fontSize: 14, 
    fontWeight: 'bold',
    minWidth: 20, 
    textAlign: 'center' },
});
