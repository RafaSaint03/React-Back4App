# 📝 Lista de Tarefas · React + Back4App

Minha lista de tarefas que **não esquece nada**. Dá F5 à vontade: as tarefas continuam aí, porque ficam guardadas na nuvem e não só na memória do navegador. ☁️

🔗 **Veja funcionando:** (https://rafasreact.vercel.app/)

---

## ✨ O que ela faz

- 📥 **Carrega** as tarefas do Back4App assim que a página abre (GET)
- ➕ **Adiciona** uma tarefa nova e salva na nuvem (POST)
- 🗑️ **Exclui** a tarefa da tela e do banco de dados (DELETE)
- 🔄 **Persiste** tudo: recarregou a página, a lista continua lá

## 🛠️ Feito com

- [React](https://react.dev/) (`useState` e `useEffect`)
- [Vite](https://vitejs.dev/)
- [Back4App](https://www.back4app.com/) (banco de dados via API REST)
- [Vercel](https://vercel.com/) (publicação)

## 🚀 Como rodar

1. `npm install`
2. Copie o `.env.example` para `.env` e preencha `VITE_APP_ID` e `VITE_REST_KEY` com as chaves do Back4App
3. `npm run dev`
