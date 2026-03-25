# 🏋️ TrainTrack

**TrainTrack** é uma plataforma moderna para academias que conecta alunos e personal trainers. O sistema permite que alunos acompanhem seu progresso diário, enquanto personais gerenciam sua carteira de alunos e montam fichas de treino personalizadas.

## 🚀 Tecnologias Utilizadas

### Frontend (`/traintrack-front`)
- **React (Vite)** com **TypeScript**
- **Tailwind CSS** para estilização responsiva e moderna
- **Lucide React** para ícones
- **Chart.js + React-Chartjs-2** para gráficos interativos de evolução
- Roteamento com **React Router**

### Backend (`/traintrack-back`)
- **Node.js** com **Express**
- **MongoDB** com **Mongoose** (Banco de dados NoSQL)
- Autenticação JWT (`jsonwebtoken`)
- Criptografia de senhas com `bcrypt`
- Envio de e-mails para recuperação de senha com `nodemailer`
- **CORS** habilitado para comunicação segura com o front

---

## 🌟 Funcionalidades Principais

### Para Alunos:
- **Dashboard de Progresso**: Gráficos visuais de evolução de carga por exercício e volume total de treino na semana.
- **Ficha de Treinos Dinâmica**: Visualização exclusiva dos treinos montados pelo seu Personal Trainer, incluindo séries, repetições e observações.
- **Perfil do Personal**: Acesso rápido ao contato de WhatsApp do treinador designado.

### Para Personal Trainers:
- **Gestão de Alunos**: Adicione novos alunos à sua carteira usando o e-mail deles.
- **Criação de Treinos**: Monte e exclua treinos diretamente na ficha do aluno, definindo exercícios, cargas, repetições, dias da semana e deixando notas extras (ex: *"foco na postura"*).
- **Perfil Profissional Editável**: Edite sua especialidade, número do CREF, anos de experiência e WhatsApp para ficar visível para todos os seus alunos.

---

## 🛠️ Como rodar o projeto localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado.
- Uma conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (ou MongoDB rodando localmente).

### 1. Configurando o Backend
1. Abra um terminal e navegue até a pasta do backend:
   ```bash
   cd traintrack-back
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo chamado `.env` na raiz do backend copiando o formato do `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=Sua_Url_Do_MongoDB_Aqui
   JWT_SECRET=super_secret_key_123
   EMAIL_USER=seu.email@gmail.com
   EMAIL_PASS=sua_senha_de_app_do_google
   ```
4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```

### 2. Configurando o Frontend
1. Abra um **novo terminal** e navegue até a pasta do frontend:
   ```bash
   cd traintrack-front
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. (Opcional) Crie um `.env` no front se seu backend estiver rodando em outra porta, caso contrário o padrão automático será `http://localhost:5000`.
4. Inicie a aplicação web:
   ```bash
   npm run dev
   ```
5. Acesse http://localhost:5173 no seu navegador.

---

## 👩‍💻 Como testar e usar
1. Entre na tela de Login e cadastre-se como **Personal**.
2. Em seguida, saia, crie uma nova conta como **Aluno**.
3. Faça login novamente como **Personal** e vá em "Meus Alunos" -> "Adicionar Aluno" e coloque o e-mail da conta do Aluno que você criou pra vinculá-lo.
4. Clique no cartão do aluno e comece a prescrever os exercícios dele! A mágica acontece em tempo real.

---
Feito com dedicação para a saúde e bem-estar de todos os treinadores e atletas! 💪
