import React, { useState, useRef } from "react";
import {View, Text, Button, Modal, TextInput, 
  FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useEffect } from "react";


export default function UsuarioScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [usuarios, setUsuarios] = useState([]);
  const flatListRef = useRef(null);
  const [editModal, setEditModal] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [novaSenha, setNovaSenha] = useState("");
  const abrirModalEditar = (usuario) => {
  setUsuarioEditando(usuario);
  setNovaSenha("");
  setEditModal(true);
};


  const SERVER_URL = "https://asc-production.up.railway.app";

  // Carrega usuários do servidor ao iniciar a tela
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const res = await fetch(`${SERVER_URL}/usuarios`);
        const data = await res.json();
        setUsuarios(data.map(u => ({ id: Date.now() + Math.random(), login: u.login, senha: u.senha })));
      } catch (err) {
        Alert.alert("Erro", "Não foi possível carregar os usuários.");
      }
    };
    fetchUsuarios();
  }, []);

  // Função para cadastrar usuário
  const handleSalvar = async () => {
    if (!login || !senha) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    try {
      const response = await fetch(`${SERVER_URL}/cadastrar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Sucesso", data.message);
        setUsuarios([...usuarios, { id: Date.now(), login, senha }]);
        setModalVisible(false);
        setLogin("");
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
              setUsuarios(usuarios.filter(u => u.login !== login));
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
  const handleEditarSenha = async () => {
    if (!novaSenha) {
      Alert.alert("Erro", "Digite a nova senha!");
      return;
    }

    try {
      const res = await fetch(`${SERVER_URL}/editar-senha`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login: usuarioEditando.login,
          novaSenha: novaSenha
        })
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert("Erro", data.error || "Falha ao alterar senha.");
        return;
      }

      Alert.alert("Sucesso", "Senha atualizada!");

      // Atualiza lista local
      setUsuarios(usuarios.map(u =>
        u.login === usuarioEditando.login
          ? { ...u, senha: novaSenha }
          : u
      ));

      setEditModal(false);

    } catch (err) {
      Alert.alert("Erro", "Falha ao conectar ao servidor.");
    }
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
              <Text style={styles.nome}>{item.login}</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => abrirModalEditar(item)}>
              <Text style={styles.editText}>✏️</Text>
             </TouchableOpacity>
            <TouchableOpacity style={styles.deleteBtn} onPress={() => handleRemover(item.login)}>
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
            placeholder="Login"
            placeholderTextColor="#807e7e"
            value={login}
            onChangeText={setLogin}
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
      <Modal visible={editModal} animationType="slide">
      <View style={styles.modal}>
        <Text style={styles.titulo}>Alterar Senha</Text>

        <Text style={{ marginBottom: 10 }}>
          Usuário: <Text style={{ fontWeight: "bold" }}>{usuarioEditando?.login}</Text>
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nova senha"
          secureTextEntry
          placeholderTextColor="#807e7e"
          value={novaSenha}
          onChangeText={setNovaSenha}
        />
        <Button title="Salvar Alteração" onPress={handleEditarSenha} />
        <View style={{ height: 8 }} />
        <Button title="Cancelar" color="red" onPress={() => setEditModal(false)} />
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
  editBtn: {
  backgroundColor: "#3498db",
  padding: 6,
  borderRadius: 6,
  marginRight: 6
  },
  editText: {
  color: "white",
  fontWeight: "bold"
},
});
