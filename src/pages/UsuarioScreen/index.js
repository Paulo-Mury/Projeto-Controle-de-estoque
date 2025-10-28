import React, { useState, useRef } from "react";
import {View, Text, Button, Modal, TextInput, 
  FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useEffect } from "react";


export default function UsuarioScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [usuarios, setUsuarios] = useState([]);
  const flatListRef = useRef(null);

  const SERVER_URL = "https://unbusinesslike-wesley-sensuously.ngrok-free.dev"; // IP do seu servidor Flask

  // Carrega usuários do servidor ao iniciar a tela
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const res = await fetch(`${SERVER_URL}/usuarios`);
        const data = await res.json();
        setUsuarios(data.map(u => ({ id: Date.now() + Math.random(), nome: u.nome, senha: u.senha })));
      } catch (err) {
        Alert.alert("Erro", "Não foi possível carregar os usuários.");
      }
    };
    fetchUsuarios();
  }, []);

  // Função para cadastrar usuário
  const handleSalvar = async () => {
    if (!nome || !senha) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    try {
      const response = await fetch(`${SERVER_URL}/cadastrar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: nome, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Sucesso", data.message);
        setUsuarios([...usuarios, { id: Date.now(), nome, senha }]);
        setModalVisible(false);
        setNome("");
        setSenha("");

        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 200);
      } else {
        Alert.alert("Erro", data.error || "Falha ao cadastrar usuário.");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível conectar ao servidor.");
    }
  };

  // Função para remover usuário
  const handleRemover = async (login) => {
    Alert.alert("Remover", "Deseja remover este usuário?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Remover",
        style: "destructive",
        onPress: async () => {
          try {
            const res = await fetch(`${SERVER_URL}/usuarios/${login}`, {
              method: "DELETE",
            });

            if (res.ok) {
              setUsuarios(usuarios.filter(u => u.nome !== login));
            } else {
              Alert.alert("Erro", "Não foi possível remover o usuário.");
            }
          } catch (err) {
            Alert.alert("Erro", "Falha na conexão com o servidor.");
          }
        },
      },
    ]);
  };


  return (
    <View style={styles.container}>
      <Button title="Cadastrar Usuário" onPress={() => setModalVisible(true)} />

      <FlatList
        ref={flatListRef}
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text>Senha: {item.senha}</Text>
            </View>
            <TouchableOpacity style={styles.deleteBtn} onPress={() => handleRemover(item.nome)}>
              <Text style={styles.deleteText}>X</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.titulo}>Cadastrar Usuário</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome"
            placeholderTextColor="#807e7e"
            value={nome}
            onChangeText={setNome}
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#807e7e"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <Button title="Salvar" onPress={handleSalvar} />
          <View style={{ height: 8 }} />
          <Button title="Cancelar" color="red" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    padding: 16 
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
  },
  info: { 
    flex: 1, 
    marginLeft: 12 
  },
  nome: { 
    fontWeight: "bold", 
    fontSize: 16, 
    color: "black" 
  },
  deleteBtn: { 
    backgroundColor: "#e74c3c", 
    padding: 6, 
    borderRadius: 6 
  },
  deleteText: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
  modal: { 
    flex: 1, 
    padding: 20, 
    justifyContent: "center" 
  },
  titulo: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 12, 
    textAlign: "center" 
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    color: "black",
  },
});
