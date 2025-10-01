import React from "react";
import {View, Text, StyleSheet, Image} from 'react-native';

export default function home(){
return(
  <View style={styles.container}>
    <View style={styles.tudo}>
   <Text style={styles.title} >home</Text>
   </View>
   <View>
    <Image style={styles.controle}
    source={require('../../assests/controle.png')} 
    />
    <Text style={styles.textc}>Controle</Text>
   </View>
</View>
);
}

const styles = StyleSheet.create({

  container: {
    backgroundColor:'#38a69dff',
     flex:1,
  },
  controle:{
  width: 120,
  height: 140,
  alignintems:'left',
  bottom: '20%',
  marginLeft:'20',
  marginTop: 200,
  },
  textc:{
  marginLeft: 150,
  margin: 100,
  },
})