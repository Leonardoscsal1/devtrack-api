# DevTrack API

API REST para gerenciamento e acompanhamento da evolução
técnica de estudantes de programação.

Projeto desenvolvido como trabalho final da disciplina de
Desenvolvimento Web II, do curso de Sistemas de Informação
do Instituto Federal do Norte de Minas Gerais (IFNMG).

## Sobre o projeto

A DevTrack API tem como objetivo auxiliar estudantes de
programação na organização de seus estudos, gerenciamento
de projetos e acompanhamento do desenvolvimento de suas
habilidades técnicas.

O sistema permite cadastrar habilidades, organizar projetos
e tarefas, registrar autoavaliações e acompanhar a evolução
do desempenho ao longo do tempo.

A aplicação utiliza uma arquitetura em camadas, autenticação
JWT, banco de dados relacional, validação de dados, upload
de arquivos e testes automatizados.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Gerenciamento do perfil do usuário.
- Cadastro e consulta de habilidades.
- Associação de habilidades ao perfil.
- Atualização do nível de conhecimento.
- Gerenciamento de projetos.
- Gerenciamento de tarefas.
- Cálculo automático do progresso dos projetos.
- Registro de avaliações de habilidades.
- Histórico de evolução técnica.
- Resumo de desempenho.
- Upload de fotos de perfil.
- Upload de imagens de projetos.
- Documentação interativa da API.
- Testes automatizados.

## Tecnologias utilizadas

| Tecnologia | Finalidade                                |
| ---------- | ----------------------------------------- |
| Node.js    | Ambiente de execução JavaScript           |
| Express    | Desenvolvimento da API REST               |
| PostgreSQL | Banco de dados relacional                 |
| Prisma ORM | Comunicação com o banco de dados          |
| JWT        | Autenticação de usuários                  |
| Bcrypt     | Hash de senhas                            |
| Zod        | Validação de dados                        |
| Multer     | Recebimento de arquivos                   |
| File-type  | Identificação do tipo de arquivo          |
| Cloudinary | Armazenamento de imagens na nuvem         |
| Jest       | Testes automatizados                      |
| Supertest  | Testes de requisições HTTP                |
| Swagger    | Documentação da API                       |
| Dotenv     | Variáveis de ambiente                     |
| Nodemon    | Reinicialização durante o desenvolvimento |
| ESLint     | Análise estática e qualidade do código    |
| Prettier   | Padronização e formatação do código       |

## Arquitetura do projeto

O projeto utiliza uma arquitetura em camadas, separando
as responsabilidades da aplicação.

- Routes: definição dos endpoints da API.
- Controllers: recebimento de requisições e envio de respostas.
- Services: implementação das regras de negócio.
- Repositories: comunicação com o banco de dados.
- Middlewares: autenticação, upload e tratamento de erros.
- Validators: validação dos dados recebidos.
- Config: configurações dos serviços utilizados.
- Docs: documentação das rotas.
- Utils: funções e classes auxiliares.

### Fluxo de uma requisição

```mermaid
flowchart LR
    A[Cliente] --> B[Routes]
    B --> C[Middlewares]
    C --> D[Controllers]
    D --> E[Services]
    E --> F[Repositories]
    F --> G[(PostgreSQL)]
```

## Estrutura de pastas

## Estrutura de pastas

```text
devtrack-api/
├── .vscode/
│   └── settings.json
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── controllers/
│   ├── docs/
│   ├── middlewares/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
├── .gitignore
├── .prettierrc
├── .prettierignore
├── eslint.config.js
├── jest.config.js
├── prisma.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Modelagem do banco de dados

O banco de dados possui seis entidades principais:

| Entidade   | Descrição                             |
| ---------- | ------------------------------------- |
| User       | Usuários cadastrados                  |
| Skill      | Habilidades disponíveis               |
| UserSkill  | Habilidades associadas aos usuários   |
| Project    | Projetos desenvolvidos pelos usuários |
| Task       | Tarefas associadas aos projetos       |
| Evaluation | Avaliações das habilidades            |

### Relacionamentos

```mermaid
erDiagram
    USER ||--o{ USER_SKILL : possui
    SKILL ||--o{ USER_SKILL : associa
    USER ||--o{ PROJECT : desenvolve
    PROJECT ||--o{ TASK : possui
    USER ||--o{ EVALUATION : realiza
    SKILL ||--o{ EVALUATION : recebe
```

A entidade UserSkill representa o relacionamento N:N
entre usuários e habilidades.

## Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js.
- NPM.
- PostgreSQL.
- Git.
- Conta no Cloudinary para realizar uploads.

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/Leonardoscsal1/devtrack-api.git
cd devtrack-api
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo .env na raiz do projeto, utilizando
o arquivo .env.example como referência.

```env
PORT=3000

DATABASE_URL="postgresql://postgres:SENHA@localhost:5432/devtrack?schema=public"

JWT_SECRET="SUA_CHAVE_SECRETA"

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Crie o banco de dados devtrack no PostgreSQL.

Preencha as variáveis com suas próprias credenciais.

Nunca compartilhe ou envie o arquivo .env ao GitHub.

### 4. Configurar o banco de dados

```bash
npx prisma generate
npx prisma migrate deploy
```

### 5. Executar a aplicação

```bash
npm run dev
```

A API estará disponível em:

http://localhost:3000/api

Para executar sem o Nodemon:

```bash
npm start
```

## Documentação Swagger

A documentação interativa da API está disponível em:

http://localhost:3000/api/docs

A documentação no formato OpenAPI JSON está disponível em:

http://localhost:3000/api/docs.json

O Swagger permite consultar e testar as rotas da API,
incluindo autenticação e upload de arquivos.

## Endpoints

### Autenticação

| Método | Rota               | Descrição         |
| ------ | ------------------ | ----------------- |
| POST   | /api/auth/register | Cadastrar usuário |
| POST   | /api/auth/login    | Realizar login    |

### Usuários

| Método | Rota              | Descrição             |
| ------ | ----------------- | --------------------- |
| GET    | /api/users/me     | Consultar perfil      |
| PUT    | /api/users/me     | Atualizar perfil      |
| DELETE | /api/users/me     | Excluir conta         |
| POST   | /api/users/avatar | Enviar foto de perfil |

### Habilidades

| Método | Rota            | Descrição            |
| ------ | --------------- | -------------------- |
| GET    | /api/skills     | Listar habilidades   |
| GET    | /api/skills/:id | Buscar habilidade    |
| POST   | /api/skills     | Cadastrar habilidade |

A edição de habilidades do catálogo geral não está disponível.
A exclusão é bloqueada e retorna o código HTTP 403.

Os usuários podem cadastrar e consultar habilidades,
além de gerenciar as habilidades associadas ao próprio perfil.

### Habilidades do usuário

| Método | Rota                 | Descrição                 |
| ------ | -------------------- | ------------------------- |
| GET    | /api/user-skills     | Listar minhas habilidades |
| POST   | /api/user-skills     | Adicionar habilidade      |
| PUT    | /api/user-skills/:id | Atualizar nível           |
| DELETE | /api/user-skills/:id | Remover habilidade        |

### Projetos

| Método | Rota                       | Descrição           |
| ------ | -------------------------- | ------------------- |
| GET    | /api/projects              | Listar projetos     |
| POST   | /api/projects              | Cadastrar projeto   |
| GET    | /api/projects/:id          | Buscar projeto      |
| PUT    | /api/projects/:id          | Atualizar projeto   |
| DELETE | /api/projects/:id          | Excluir projeto     |
| GET    | /api/projects/:id/progress | Consultar progresso |
| POST   | /api/projects/:id/image    | Enviar imagem       |

### Tarefas

| Método | Rota                    | Descrição        |
| ------ | ----------------------- | ---------------- |
| GET    | /api/projects/:id/tasks | Listar tarefas   |
| POST   | /api/projects/:id/tasks | Cadastrar tarefa |
| GET    | /api/tasks/:id          | Buscar tarefa    |
| PUT    | /api/tasks/:id          | Atualizar tarefa |
| DELETE | /api/tasks/:id          | Excluir tarefa   |

### Avaliações

| Método | Rota                            | Descrição                 |
| ------ | ------------------------------- | ------------------------- |
| GET    | /api/evaluations                | Listar avaliações         |
| POST   | /api/evaluations                | Cadastrar avaliação       |
| GET    | /api/evaluations/:id            | Buscar avaliação          |
| PUT    | /api/evaluations/:id            | Atualizar avaliação       |
| DELETE | /api/evaluations/:id            | Excluir avaliação         |
| GET    | /api/evaluations/skill/:skillId | Avaliações por habilidade |

### Histórico

| Método | Rota                 | Descrição            |
| ------ | -------------------- | -------------------- |
| GET    | /api/history         | Consultar histórico  |
| GET    | /api/history/summary | Resumo de desempenho |

## Autenticação

A autenticação é realizada utilizando JSON Web Token (JWT).

Após realizar o login, o usuário recebe um token que deverá
ser enviado no cabeçalho das requisições protegidas.

```http
Authorization: Bearer SEU_TOKEN
```

### Exemplo de cadastro

POST /api/auth/register

```json
{
    "name": "Leonardo",
    "email": "leonardo@example.com",
    "password": "DevTrack123"
}
```

### Exemplo de login

POST /api/auth/login

```json
{
    "email": "leonardo@example.com",
    "password": "DevTrack123"
}
```

### Exemplo de cadastro de projeto

POST /api/projects

```json
{
    "title": "DevTrack API",
    "description": "Projeto de desenvolvimento web.",
    "status": "IN_PROGRESS"
}
```

### Exemplo de avaliação

POST /api/evaluations

```json
{
    "skillId": 1,
    "score": 8,
    "feedback": "Aprendi a desenvolver APIs REST."
}
```

## Upload de arquivos

O sistema utiliza Multer para receber arquivos e Cloudinary
para armazenar imagens na nuvem.

Regras de upload:

- Formatos permitidos: JPG, PNG e WEBP.
- Tamanho máximo: 5 MB.
- Apenas um arquivo por requisição.
- Campo do arquivo: image.
- Formato da requisição: multipart/form-data.

O banco de dados armazena somente a URL da imagem.

## Cálculo de progresso

O progresso de um projeto é calculado com base na
quantidade de tarefas concluídas.

O campo pendingTasks representa todas as tarefas ainda não
concluídas, incluindo aquelas em andamento.

```text
Progresso = (Tarefas concluídas / Total de tarefas) × 100
```

Caso não existam tarefas, o progresso é igual a zero.

## Evolução técnica

O sistema permite registrar avaliações com notas inteiras
entre 0 e 10.

A evolução é calculada pela diferença entre a última
e a primeira avaliação de uma habilidade.

```text
Evolução = Última nota - Primeira nota
```

A evolução é expressa em pontos, podendo ser positiva,
negativa ou igual a zero.

A média geral considera todas as avaliações do estudante.

O totalSkills contabiliza as habilidades associadas ao perfil,
enquanto o array skills apresenta as habilidades que possuem
avaliações registradas.

Também são calculados indicadores como média, maior nota,
menor nota e quantidade de avaliações.

## Validação e tratamento de erros

A aplicação utiliza Zod para validar os dados recebidos
e um middleware centralizado para tratar erros.

| Código HTTP | Descrição                               |
| ----------- | --------------------------------------- |
| 200         | Requisição realizada com sucesso        |
| 201         | Recurso criado com sucesso              |
| 400         | Dados inválidos                         |
| 401         | Usuário não autenticado                 |
| 403         | Acesso não permitido                    |
| 404         | Recurso não encontrado                  |
| 409         | Conflito de dados                       |
| 500         | Erro interno do servidor                |
| 502         | Erro de comunicação com serviço externo |

## Testes automatizados

Os testes foram desenvolvidos utilizando Jest e Supertest.

As principais funcionalidades testadas são:

- Cadastro e autenticação.
- Gerenciamento de habilidades.
- Gerenciamento de projetos.
- Gerenciamento de tarefas.
- Avaliações.
- Histórico de evolução.
- Upload de arquivos.
- Validação de dados.
- Controle de acesso.
- Disponibilidade da documentação.

### Configuração do ambiente de testes

Crie um banco de dados separado no PostgreSQL chamado `devtrack_test`.

Crie um arquivo `.env.test` na raiz do projeto com as configurações do ambiente de testes:

```env
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/devtrack_test?schema=public"
JWT_SECRET="CHAVE_EXCLUSIVA_PARA_TESTES"
```

Aplique as migrations no banco de testes antes de executar a suíte.

O arquivo `tests/setup.js` verifica se o banco utilizado possui o nome `devtrack_test`, evitando a execução acidental dos testes no banco principal.

Para executar os testes:

```bash
npm test -- --runInBand
```

Nunca utilize credenciais do banco de produção no ambiente de testes.

Os testes de upload utilizam mocks para simular o
Cloudinary, evitando o envio de arquivos reais.

## Segurança

- Senhas protegidas com Bcrypt.
- Autenticação baseada em JWT.
- Validação dos dados recebidos.
- Controle de acesso aos recursos dos usuários.
- Credenciais armazenadas em variáveis de ambiente.
- Validação de tipo e tamanho dos arquivos enviados.

## Qualidade e padronização do código

O projeto utiliza ESLint para identificar problemas no código e Prettier para padronizar sua formatação.

Verificar problemas no código:

```bash
npm run lint
```

Corrigir automaticamente os problemas compatíveis:

```bash
npm run lint:fix
```

Formatar os arquivos do projeto:

```bash
npm run format
```

Verificar se os arquivos estão formatados corretamente:

```bash
npm run format:check
```

Essas ferramentas são utilizadas durante o desenvolvimento e contribuem para a organização, legibilidade e manutenção do código.

## Deploy

A DevTrack API está disponível publicamente nos seguintes endereços:

- **API:**  https://devtrack-api-qhxk.onrender.com/api
- **Documentação Swagger:**  https://devtrack-api-qhxk.onrender.com/api/docs
- **Repositório:** https://github.com/Leonardoscsal1/devtrack-api

### Infraestrutura de produção

| Serviço    | Finalidade                    |
|---         |---                            |
| Render     | Hospedagem da API             |
| Neon       | Banco de dados PostgreSQL     |
| Cloudinary | Armazenamento de imagens      |
| GitHub     | Versionamento do código-fonte |

> A aplicação utiliza o plano gratuito do Render, podendo
> apresentar uma demora no primeiro acesso após um período
> de inatividade.


## Requisitos do trabalho final

| Requisito                 | Implementação                                         |
| ------------------------- | ----------------------------------------------------- |
| Banco de dados relacional | PostgreSQL e Prisma ORM                               |
| No mínimo três entidades  | Seis entidades implementadas                          |
| Relacionamento 1:N        | Usuários e projetos, projetos e tarefas, entre outros |
| Arquitetura em camadas    | Routes, Controllers, Services e Repositories          |
| Testes automatizados      | Jest e Supertest                                      |
| Validação de dados        | Zod                                                   |
| Tratamento de erros       | AppError e middleware centralizado                    |
| Upload de arquivos        | Multer e Cloudinary                                   |
| Documentação              | Swagger e README                                      |
| Autenticação              | JWT e Bcrypt                                          |
| Deploy público            | Render e Neon — pendente de publicação                |

## Contexto acadêmico

- Instituição: Instituto Federal do Norte de Minas Gerais.
- Curso: Sistemas de Informação.
- Disciplina: Desenvolvimento Web II.
- Projeto: DevTrack API.

## Desenvolvedores

- Leonardo Santos
- Pedro Henrique Mendes
- Luiz Henrique Pêgo
- Cristian Afonso
- Everton Gabriel

## Finalidade

Projeto desenvolvido para fins acadêmicos, aplicando
conceitos de desenvolvimento back-end, APIs REST,
bancos de dados, autenticação, arquitetura em camadas,
testes automatizados e documentação de software.
