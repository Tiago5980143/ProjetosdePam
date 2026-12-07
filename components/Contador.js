import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Exercício 2 - Contador com monitoramento
export default function Contador() {
  const [valor, setValor] = useState(0);

  // Roda sempre que "valor" mudar
  useEffect(() => {
    console.log('O contador foi alterado!');
  }, [valor]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.botao, styles.menos]}
        onPress={() => setValor(valor - 1)}
      >
        <Text style={styles.textoBotao}>−</Text>
      </TouchableOpacity>

      <Text style={styles.numero}>{valor}</Text>

      <TouchableOpacity
        style={[styles.botao, styles.mais]}
        onPress={() => setValor(valor + 1)}
      >
        <Text style={styles.textoBotao}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  botao: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menos: {
    backgroundColor: '#ef4444',
  },
  mais: {
    backgroundColor: '#22c55e',
  },
  textoBotao: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },
  numero: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
});
