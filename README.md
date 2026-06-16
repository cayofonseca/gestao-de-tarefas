# 🚀 Gestor de tarefas - API

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeORM](https://img.shields.io/badge/TypeORM-FE0902?style=for-the-badge&logo=typeorm&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)

> **📚 Nota de Estudo e Portfólio:** Este projeto nasceu de uma iniciativa pessoal de estudos focada em aprofundar conhecimentos em **Arquitetura Hexagonal**. O principal motivador foi implementar, do absoluto zero e na prática, a transição estrutural do padrão MVC tradicional (Framework-Driven) para uma abordagem orientada ao domínio, evidenciando as diferenças de acoplamento, testabilidade e separação de responsabilidades.

## 🎯 O Objetivo do Projeto

Este repositório não é um CRUD convencional. Ele foi desenvolvido como um laboratório prático para demonstrar a aplicação de **Arquitetura Limpa** em um domínio complexo de gestão de projetos. O objetivo principal é provar o isolamento absoluto das regras de negócio (máquinas de estado das tarefas, hierarquias de sprints e projetos) em relação às ferramentas de infraestrutura (framework web, ORM e banco de dados).

## 🧠 Arquitetura e Conceitos Aplicados

- **Arquitetura Hexagonal (Ports & Adapters):** Isolamento do núcleo da aplicação, garantindo que o Domínio não conheça detalhes do NestJS, requisições HTTP ou bancos de dados.
- **Domain-Driven Design (DDD):** Modelagem de entidades ricas (Projetos, Epics, Sprints, Tarefas) que protegem ativamente seus estados internos e encapsulam as regras de transição.
- **Princípios SOLID:** Forte aderência à Responsabilidade Única (SRP) e à Injeção de Dependências (DI) por meio de contratos (Interfaces) bem definidos.
- **Repository Pattern:** Separação clara entre a lógica de persistência e a lógica de negócio, utilizando o padrão Mapper para traduzir modelos de banco (Data Models) para entidades puras.

## ✨ Principais Funcionalidades

- **Máquina de Estados de Tarefas:** Regras estritas de _Workflow_. Uma tarefa não pode ser concluída se houver subtarefas pendentes, lançando exceções de domínio claras e testáveis.
- **RBAC Multilocatário (Role-Based Access Control):** Autorização baseada em contexto. Um usuário pode ser Administrador no "Projeto A" e apenas Visualizador no "Projeto B".
- **Consultas de Alta Performance:** Utilização avançada do _Query Builder_ do TypeORM para renderizar painéis Kanban complexos com uma única ida otimizada ao banco de dados PostgreSQL.
- **Métricas Ágeis (Manipulação de Dados):** Cálculo de _Sprint Velocity_ e engajamento da equipe processados através de lógicas funcionais (`map`, `filter`, `reduce`) diretamente na camada de Aplicação.

## 📂 Estrutura de Diretórios (Hexagonal)

O projeto está estritamente organizado em três camadas principais:

```text
src/
├── domain/                  # Entidades ricas, contratos (Portas) e Enums puros. Zero dependências externas.
├── application/             # Casos de Uso (Maestros) que orquestram a execução das regras de negócio.
└── infrastructure/          # O mundo externo e as ferramentas do NestJS.
    ├── adapters/
    │   ├── entrypoints/     # Controllers HTTP (REST).
    │   └── outbound/        # Repositórios TypeORM, integrações externas.
    ├── framework/           # Guards de RBAC, Interceptors e Global Exception Filters.
    └── ioc/                 # Módulos de injeção de dependência (Composition Root).
```

## 🧪 Testes

Devido à adoção da Arquitetura Hexagonal, os testes de regras de negócio são extremamente rápidos e resilientes.
Os Casos de Uso e as Entidades de Domínio são validados com testes unitários em milissegundos usando **Jest**, sem a necessidade de subir um banco de dados em memória, utilizando apenas dublês de teste (Mocks/Stubs) para os contratos dos repositórios.

## 🚀 Como Executar o Projeto

**Pré-requisitos:** Node.js, npm e Docker.

**1. Clone o repositório**

```bash
git clone [https://github.com/cayofonseca/gestao-de-tarefas.git](https://github.com/cayofonseca/gestao-de-tarefas.git)
cd agile-tracker-api
```

**2. Instale as dependências**

```bash
npm install
```

**3. Suba o banco de dados via Docker**

```bash
docker-compose up -d
```

**4. Execute a aplicação**

```bash
# Modo de desenvolvimento
npm run start:dev
```
