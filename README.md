# 🎬 Movie Catalog Frontend

Aplicação web desenvolvida com **Angular** para gerenciamento de um catálogo de filmes. O sistema consome uma **REST API** desenvolvida em **Java com Spring Boot**, permitindo o cadastro e gerenciamento de filmes, atores e gêneros por meio de uma interface moderna e responsiva.

O projeto foi desenvolvido com o objetivo de praticar o desenvolvimento de aplicações SPA (Single Page Applications), aplicando conceitos de componentização, consumo de APIs REST, roteamento e organização do código.

---

## ✨ Funcionalidades

- 🎬 Cadastro de filmes
- 📋 Listagem de filmes
- ✏️ Edição de filmes
- 🗑️ Remoção de filmes
- 🎭 Cadastro de atores
- 👥 Listagem de atores
- ✏️ Edição de atores
- 🗑️ Remoção de atores
- 🎞️ Cadastro de gêneros
- 🗂️ Listagem de gêneros
- ✏️ Edição de gêneros
- 🗑️ Remoção de gêneros
- 🔗 Associação de atores e gêneros aos filmes
- 🌐 Consumo de uma REST API
- 📱 Interface responsiva

---

## 🛠️ Tecnologias

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap
- Angular Router
- HttpClient

---

## 📁 Estrutura do Projeto

```text
src/
├── app/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── models/
│   ├── guards/
│   └── shared/
├── assets/
├── environments/
└── main.ts
```

A aplicação foi organizada seguindo a arquitetura recomendada pelo Angular, separando responsabilidades entre componentes, serviços, modelos e rotas para facilitar a manutenção e evolução do projeto.

---

## 🚀 Como executar

### Pré-requisitos

- Node.js
- Angular CLI

### Clone o repositório

```bash
git clone https://github.com/Vicentevgn/segunda_entrega.git

cd segunda_entrega
```

### Instale as dependências

```bash
npm install
```

### Execute a aplicação

```bash
ng serve
```

Após iniciar o servidor, acesse:

```
http://localhost:4200
```

> **Importante:** Para o funcionamento completo da aplicação, a REST API do projeto **movie-catalog-poow2** deve estar em execução.

---

## 🔗 Backend

O frontend consome a API disponível no repositório:

**movie-catalog-poow2**  
https://github.com/Vicentevgn/movie-catalog-poow2

---

## 👨‍💻 Autor

Desenvolvido por **Vicente Nascimento**.
