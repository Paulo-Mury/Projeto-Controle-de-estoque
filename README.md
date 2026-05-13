# 📦 Controle de Estoque Mobile

Aplicativo mobile para gerenciamento de estoque e controle de vendas, desenvolvido com React Native + Expo e backend em Python.

---

## 🚀 Tecnologias

**Frontend (Mobile)**
- React Native 0.81 + Expo 54
- React Navigation (Stack, Bottom Tabs, Drawer)
- React Native Chart Kit — gráficos e relatórios
- Axios — comunicação com a API
- AsyncStorage — persistência local

**Backend**
- Python
- MySQL

---

## ✨ Funcionalidades

- Cadastro e gerenciamento de produtos
- Controle de entrada e saída de estoque
- Registro de vendas
- Gráficos e relatórios de movimentação
- Armazenamento local com sincronização via Firebase
- Navegação por abas e menu lateral (drawer)

---

## 📁 Estrutura do Projeto

```
├── App.js              # Ponto de entrada
├── src/                # Telas e componentes
├── backend/            # API em Python
├── assets/             # Imagens e ícones
├── app.json            # Configuração Expo
└── eas.json            # Configuração de build (EAS)
```

---

## ⚙️ Como Rodar

### Pré-requisitos
- Node.js 18+
- Expo CLI
- Python 3.x

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Paulo-Mury/Projeto-Controle-de-estoque.git
cd Projeto-Controle-de-estoque

# Instale as dependências
npm install

# Inicie o app
npx expo start
```

### Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

---

## 📱 Build

O projeto utiliza EAS Build para geração dos arquivos `.apk` / `.ipa`.

```bash
eas build --platform android
```

---

## 👨‍💻 Autor

**Paulo Mury**
- GitHub: [@Paulo-Mury](https://github.com/Paulo-Mury)
- LinkedIn: [devpaulomury](https://www.linkedin.com/in/devpaulomury/)
