# 💪 TrainTrack

Aplicação web para acompanhamento de treinos, progresso de carga e volume ao longo do tempo.

## 🚀 Tecnologias utilizadas

- React
- Vite
- Chart.js
- React ChartJS 2
- TypeScript
- Shadcn UI

---

## ⚙️ Como rodar o projeto

### 1. Clone o repositório

```bash
git clone <url-do-repo>
cd traintrack
2. Instale as dependências
npm install

⚠️ PROBLEMAS COMUNS (IMPORTANTE)
❌ Erro de conflito com Vite (ERESOLVE)

Se aparecer erro envolvendo:

lovable-tagger

vite@8

@vitejs/plugin-react

👉 Isso acontece porque:

lovable-tagger NÃO é compatível com Vite 8

@vitejs/plugin-react@6 exige Vite 8

✅ Solução

Use versões compatíveis:

npm uninstall vite @vitejs/plugin-react --force
npm install vite@7 @vitejs/plugin-react@5

Depois:

rm -rf node_modules package-lock.json
npm install

❌ Erro: react-chartjs-2 não encontrado
Failed to resolve import "react-chartjs-2"

✅ Solução

Instale as libs de gráfico:

npm install react-chartjs-2 chart.js
▶️ Rodar o projeto
npm run dev
```
