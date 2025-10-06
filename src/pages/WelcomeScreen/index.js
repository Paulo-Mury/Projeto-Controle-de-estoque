import React, { use } from "react";
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import * as Animatable from 'react-native-animatable'

import { useNavigation } from '@react-navigation/native'

export default function WelcomeScreen() {
   const navigation = useNavigation();

return(
 <View style={styles.container}>
    <View style={styles.image}>
      <Animatable.Image
         animation="flipInY"
         source={require('../../assests/logo1.png')}
         style={{ width: 300, height: 300, resizeMode: 'contain' }}
      />
    </View>

    <Animatable.View delay={600} animation="fadeInUp" style={styles.title}>
      <Text style={styles.text}>Gerencie os produtos da sua empresa de qualquer lugar!</Text>
      <Text style={styles.login}>Faça login para começar</Text>
    
    <TouchableOpacity style={styles.button}
      onPress={ () => navigation.navigate('login')}
    >
      <Text style={styles.acesso}>Acessar</Text>
    </TouchableOpacity>
     </Animatable.View>
 </View> 
);
}

const styles = StyleSheet.create({
   container:{
    flex:1,
    backgroundColor: '#38a69d',
   },
   image:{
    flex:2,
    backgroundColor: '#38a69d',
    alignItems: 'center',
    justifyContent:'center',
   }, 
   title:{
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius :25,
    paddingStart: "5%",
    paddingEnd: '5%',
   },
   text:{
    fontSize:24,
    fontWeight:'bold',
    marginTop:28,
    marginBottom:12,
   },
   login:{
    color:"#a1a1a1",
   },
   button:{
   position: 'absolute',
   backgroundColor:'#38a69d',
   borderRadius: 50,
   paddingVertical: 8,
   width: '60%',
   alignSelf: 'center',
   bottom: '20%',
   alignItems:'center',
   justifyContent:'center',
   },
   acesso:{
    fontSize: 18,
    color: '#fff',
    fontweight:'bold',
   },
})