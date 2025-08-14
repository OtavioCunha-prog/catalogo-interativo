# Catálogo Interativo (Expo + React Native + Axios + Redux Toolkit)

Aplicativo para listar produtos por categoria (masculino/feminino), com login, detalhes e logout.

## ✅ Requisitos atendidos
- Login com validação simples e armazenamento temporário (Redux Toolkit).
- Lista de produtos separada por abas (masculino/feminino) consumindo API real (DummyJSON).
- Tela de detalhes com nome, imagem, descrição, preço e desconto.
- Logout funcional.
- Organização do código em `src/screens`, `src/components`, `src/services`, `src/store`.
- README com instruções de execução.

## 💻 Como rodar
```bash
# 1. Instale as dependências
npm install

# 2. Inicie o app
npx expo start

# 3. Se mostrar tela antiga, limpe o cache
npx expo start -c
```

## 📦 Dependências principais
- Expo / React Native
- React Navigation (native stack)
- Axios
- Redux Toolkit + React Redux
- react-native-gesture-handler / reanimated / safe-area-context / screens

## 🌐 Endpoints usados (DummyJSON)
- Lista por categoria: `https://dummyjson.com/products/category/{categoria}`
- Detalhe: `https://dummyjson.com/products/{id}`

## 🗂 Estrutura
```
src/
  components/
    ProductCard.js
  screens/
    LoginScreen.js
    ProductListScreen.js
    ProductDetailsScreen.js
  services/
    api.js
  store/
    index.js
    slices/
      authSlice.js
      productsSlice.js
```
