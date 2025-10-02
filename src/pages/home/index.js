import React from "react";
import {View, Text, StyleSheet, Image, ScrollView} from 'react-native';

export default function home(){
return(

  <ScrollView style={styles.container}>
    <View style={styles.tudo}>
      <Text style={styles.title} >Home</Text>
    </View>
    <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/controle.png')}/>
      <Text style={styles.textc}>Controle De Portão</Text>
        <Text style={styles.Preco}>R$70,00</Text>
      
      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>
   
   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/camdome.png')}/>
      <Text style={styles.textc}>Câmera Dome</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/camera.jpg')}/>
      <Text style={styles.textc}>Câmera</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/cvr32canais.webp')}/>
      <Text style={styles.textc}>cvr32 canais</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/motorbasculante.webp')}/>
      <Text style={styles.textc}>Motor basculante</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>
      
      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>
   </View>

   <View style={styles.containerProdutos}>
      <Image style={styles.controle}
      source={require('../../assests/tdm i 300.jpg')}/>
      <Text style={styles.textc}>Tdm i 300</Text>
      <Text style={styles.Preco}>R$70,00</Text>

      <View style={styles.Remover_Adicionar}>
        <Text style={styles.Remover}>-</Text>
        <Text style={styles.Adicionar}>+</Text>
      </View>

   </View>
   
  </ScrollView>
);
}

const styles = StyleSheet.create({

  container: {
    backgroundColor:'#38a69dff',
    flex:1,
  },
  controle:{
    width:70,
    height: 70,
    marginTop:5,
    marginLeft:'2%',
    borderRadius: 3,
    backgroundColor:'#e2e2e2ff',
  },
  title:{
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
    width: '95%',
    alignSelf:'center',
    textAlign:'center',
  },
  textc:{
    fontSize: 14,
    fontWeight: 'bold',
    alignSelf:'center',
  },
  containerProdutos:{
    justifyContent: 'space-between',
    flexDirection:'row',
    backgroundColor:'#ffffffff',
    width: '97%',
    height: 80,
    marginTop: 10,
    alignSelf:'center',
    borderRadius: 10,
  },
  Preco:{
    fontSize: 16,
    fontWeight: 'bold',
    color:'#38a69dff',
    alignSelf:'center',
  },
  Remover:{
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor:'#f44336',
    borderRadius: 5,
    width: 20,
    height: 25,
    textAlign:'center',
    alignSelf:'center',
  },
  Adicionar:{
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor:'#2196F3',
    borderRadius: 5,
    width: 20,
    height: 25,
    textAlign:'center',
    alignSelf:'center',
  },
  Remover_Adicionar:{
    flexDirection:'row',
    justifyContent:'space-between',
    margin: 5,
    alignContent:'center',
    width: 50,
  },
  
})