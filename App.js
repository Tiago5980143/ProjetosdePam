import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import BoasVindas from './components/BoasVindas';
import Contador from './components/Contador';
import TituloNome from './components/TituloNome';

export default function App() {
  return (
    <View style={styles.tela}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.cabecalho}>Praticando useEffect</Text>

        {/* Exercício 1 - não desenha nada, só dispara o alert ao carregar */}
        <BoasVindas />

        <View style={styles.cartao}>
          <Text style={styles.rotulo}>Exercício 2 - Contador</Text>
          <Contador />
        </View>

        <View style={styles.cartao}>
          <Text style={styles.rotulo}>Exercício 3 - Título dinâmico</Text>
          <TituloNome />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  conteudo: {
    padding: 20,
    paddingTop: 50,
  },
  cabecalho: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f8fafc',
    textAlign: 'center',
    marginBottom: 24,
  },
  cartao: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
  },
  rotulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#38bdf8',
    marginBottom: 14,
  },
});
