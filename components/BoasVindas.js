import { useEffect } from 'react';
import { Alert } from 'react-native';

// Exercício 1 - Mensagem de boas-vindas
export default function BoasVindas() {
  useEffect(() => {
    // Array de dependências vazio: roda só uma vez, quando o componente é montado
    Alert.alert('Aviso', 'Bem-vindo ao sistema!');
  }, []);

  // O componente não precisa mostrar nada na tela
  return null;
}
