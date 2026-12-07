# Praticando useEffect – React Native (Expo)

App com três exercícios sobre `useState` e `useEffect`:

1. **BoasVindas** (`components/BoasVindas.js`) – mostra um alert "Bem-vindo ao sistema!" uma única vez ao abrir o app (`useEffect` com `[]`).
2. **Contador** (`components/Contador.js`) – botões de + e −; a cada mudança aparece "O contador foi alterado!" no console (`useEffect` com `[valor]`).
3. **TituloNome** (`components/TituloNome.js`) – campo de nome; o título muda para "Olá, Nome!" sempre que o nome muda (`useEffect` com `[nome]`).

## Como rodar

```bash
npm install
npx expo start
```

Depois é só ler o QR Code com o app **Expo Go** no celular.
