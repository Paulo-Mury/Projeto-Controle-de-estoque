import React, { useState } from "react";
import {View, Text, StyleSheet, TextInput, TouchableOpacity, Alert} from 'react-native';
import { useNavigation } from '@react-navigation/native'

export default function LoginScreen(){
   const navigation = useNavigation();
   const [login, setLogin] = useState('');
   const [senha, setSenha] = useState('');
   
   const handleLogin = () => {
     // Aqui você pode adicionar a lógica de autenticação
     if (!login.trim() || !senha.trim()) {
       Alert.alert('Erro', 'Por favor, preencha todos os campos.');
       return;
     }
      // Se a autenticação for bem-sucedida, navegue para a tela inicial  
      navigation.navigate('home');
    };

return(
  <View style={styles.container}>
   <Text style={styles.Text}>Login</Text>

    <TextInput placeholder="Digite login..."style={styles.textInput}value={login} onChangeText={setLogin}/>
    <TextInput placeholder="Digite Senha..." style={styles.SenhaInput}value={senha} onChangeText={setSenha}secureTextEntry/>
    <TouchableOpacity style={styles.button}
      onPress={(handleLogin)}
    >
      <Text style={styles.acesso}>Acessar</Text>
    </TouchableOpacity>
    
    <TouchableOpacity style={styles.esqueceu}
      onPress={ () => navigation.navigate('')}  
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
})
