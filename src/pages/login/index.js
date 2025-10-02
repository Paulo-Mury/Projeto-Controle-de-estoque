import React, { use } from "react";
import {View, Text, StyleSheet, TextInput, TouchableOpacity} from 'react-native';

import { useNavigation } from '@react-navigation/native'

export default function login(){
   const navigation = useNavigation();
return(
  <View style={styles.container}>
   <Text style={styles.Text}>Login</Text>

    <TextInput placeholder="Digite login..."style={styles.textInput}/>
    <TextInput placeholder="Digite Senha..." style={styles.SenhaInput}/>
    <TouchableOpacity style={styles.button}
      onPress={ () => navigation.navigate('home')}
    >
      <Text style={styles.acesso}>Acessar</Text>
    </TouchableOpacity>

    <TouchableOpacity style={styles.cadastro}
      onPress={ () => navigation.navigate('')} //Colocar a pagina de cadastro aqui
    >
      <Text style={styles.cadastro}>Não tem conta? Crie aqui</Text>
    </TouchableOpacity>
    
    <TouchableOpacity style={styles.esqueceu}
      onPress={ () => navigation.navigate('')} //Colocar a pagina de esqueceu a senha aqui 
    >
      <Text style={styles.esqueceu}>Esqueceu a senha?</Text>
    </TouchableOpacity>
    
  </View>
);
}

const styles = StyleSheet.create({
    container:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: "#38a69d"
    },
    Text:{
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 10
    },
    textInput:{
      width: '90%',
      height:40,
      backgroundColor: '#ffffffff',
      borderRadius:20,
      paddingLeft:20,
      marginTop:10,
      color: '#000000ff'
    },
    SenhaInput:{
      width: '90%',
      height:40,
      backgroundColor: '#fcfcfcff',
      borderRadius:20,
      paddingLeft:20,
      marginTop:10,
      color: '#080000ff'
    },
    button:{
      marginTop:10,
      backgroundColor:'#000000ff',
      borderRadius: 50,
      paddingVertical: 8,
      width: '60%',
      alignItems:'center',
    },
    acesso:{
      fontSize:18,
      color: '#fff',
      fontweight:'bold',
    },
    esqueceu:{
      marginTop:5,
      color:'#ffffff',
    },
    cadastro:{
      marginTop:10,
      color:'#ffffff',
    }
})
