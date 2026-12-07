import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Platform } from 'react-native';

// Exercício 3 - Alterando o título
export default function TituloNome() {
  const [nome, setNome] = useState('');
  const [titulo, setTitulo] = useState('Olá!');

  // Roda sempre que "nome" mudar
  useEffect(() => {
    const novoTitulo = nome.trim() ? `Olá, ${nome.trim()}!` : 'Olá!';
    setTitulo(novoTitulo);

    // Se o app estiver rodando no navegador, muda também o título da aba
    if (Platform.OS === 'web') {
      document.title = novoTitulo;
    }
  }, [nome]);

  return (
    <View>
      <Text style={styles.titulo}>{titulo}</Text>

      <TextInput
        style={styles.campo}
        placeholder="Digite seu nome"
        placeholderTextColor="#94a3b8"
        value={nome}
        onChangeText={setNome}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
    textAlign: 'center',
    marginBottom: 14,
  },
  campo: {
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    borderWidth: 1,
    borderColor: '#38bdf8',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
});
