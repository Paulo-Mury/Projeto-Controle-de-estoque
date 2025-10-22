import React, { useState } from "react";
import {View, Text, StyleSheet, TextInput, TouchableOpacity, Alert} from 'react-native';
import { useNavigation } from '@react-navigation/native'

export default function LoginScreen(){
   const navigation = useNavigation();
   const [login, setLogin] = useState('');
   const [senha, setSenha] = useState('');
   
   const ValidacaoLogin = async () => {
    if (!login.trim() || !senha.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      const response = await fetch('http://192.168.200.71:5000/login', {  // Substitua SEU_IP pelo IP da sua máquina
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, senha })
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert(data.message);
        navigation.navigate('home'); // Navega para a tela home se login válido
      } else {
        Alert.alert(data.error); // Mostra erro do servidor (login não encontrado ou senha incorreta)
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
    }
  };

return(
  <View style={styles.container}>
   <Text style={styles.Text}>Login</Text>
    <View style={styles.linha}/>

          
    <TextInput placeholder="Digite login..." //Gereciamento de estado para os campos de login
    style={styles.textInput}
    value={login} 
    onChangeText={setLogin}/>

        
    <TextInput placeholder="Digite Senha..." //Gereciamento de estado para os campos de senha
    style={styles.SenhaInput}
    value={senha} onChangeText={setSenha}
    secureTextEntry/>

    <TouchableOpacity style={styles.button}
      onPress={(ValidacaoLogin)} // Chame a função de validação ao pressionar o botão
    >
      <Text style={styles.acesso}>Acessar</Text>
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
      width: '70%',
      height: 40,
      backgroundColor: '#ffffffff',
      borderRadius: 20,
      paddingLeft: 20,
      marginTop: 30,
      color: '#000000ff'
    },
    SenhaInput:{
      width: '70%',
      height: 40,
      backgroundColor: '#fcfcfcff',
      borderRadius: 20,
      paddingLeft: 20,
      marginTop: 10,
      color: '#080000ff'
    },
    button:{
      marginTop: 10,
      backgroundColor:'#000000ff',
      borderRadius: 50,
      paddingVertical: 8,
      width: '40%',
      alignItems:'center',
    },
    acesso:{
      fontSize: 18,
      color: '#fff',
      fontweight:'bold',
    },
    esqueceu:{
      marginTop: 5,
      color:'#ffffff',
    },
    linha: {
      width: '80%',          
      height: 1,             
      backgroundColor: '#000000ff',
      marginEnd: 5,        
      alignSelf: 'center',
    },
})
