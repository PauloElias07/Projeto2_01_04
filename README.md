# Projeto Node.js - Extração de Links com RegEx

**Aluno:** Paulo Roberto Santos Elias

## 📌 Descrição

Este projeto foi desenvolvido em **Node.js** com o objetivo de realizar a leitura de um arquivo Markdown e extrair automaticamente referências técnicas (links) utilizando **Expressões Regulares (RegEx)**.

O sistema lê o arquivo `Projeto2_arquivo.md`, identifica os links estruturados em Markdown e exibe no terminal uma lista formatada contendo o **nome da referência** e sua **URL correspondente**.

---

## ⚙️ Funcionalidades

O projeto implementa as seguintes funcionalidades:

* **Leitura assíncrona de arquivos** utilizando `fs/promises` e `async/await`
* **Extração de dados com Expressões Regulares (RegEx)**
* **Captura do nome da referência e da URL simultaneamente**
* **Tratamento de erros com try/catch**
* **Exibição de mensagens de erro destacadas usando a biblioteca `chalk`**
* **Saída formatada no terminal**

Formato de saída:

Referência: NOME | Link: URL

---

## 🧰 Tecnologias utilizadas

* Node.js
* JavaScript
* RegEx (Expressões Regulares)
* Biblioteca Chalk
* Markdown

---

## 📂 Estrutura do Projeto

projeto-terminal
│
├── app.js
├── package.json
├── package-lock.json
├── Projeto2_arquivo.md
└── README.md

---

## ▶️ Como executar o projeto

### 1️⃣ Clonar o repositório

git clone https://github.com/seu-usuario/projeto-terminal.git

### 2️⃣ Acessar a pasta do projeto

cd projeto-terminal

### 3️⃣ Instalar as dependências

npm install

### 4️⃣ Executar o projeto

node app.js

ou

npm start

---

## 📄 Exemplo de referências no arquivo Markdown

O arquivo `Projeto2_arquivo.md` deve conter links no seguinte formato:

[Node.js](https://nodejs.org/)
[NPM](https://www.npmjs.com/)
[React](https://react.dev/)

---

## 🖥️ Exemplo de saída no terminal

Referência: Node.js | Link: https://nodejs.org/
Referência: NPM | Link: https://www.npmjs.com/
Referência: React | Link: https://react.dev/

---

## ❗ Tratamento de erros

Caso o arquivo `Projeto2_arquivo.md` não seja encontrado ou não possa ser lido, o sistema exibirá uma mensagem de erro destacada no terminal utilizando a biblioteca **chalk**.

---

## 🎯 Objetivo da atividade

Esta atividade tem como objetivo praticar:

* Manipulação de arquivos no Node.js
* Uso de Promises e Async/Await
* Aplicação de Expressões Regulares
* Organização de projetos em JavaScript
* Uso de dependências externas via NPM


