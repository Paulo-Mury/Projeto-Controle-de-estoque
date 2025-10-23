import React, { useEffect } from "react";

export default function Logout({ navigation }) {
  // Redireciona para a tela de login
  useEffect(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: "login" }],
    });
  }, []);

  return null;
}
