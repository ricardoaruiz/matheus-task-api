# 🚀 API Fastify - Gerenciador de Tarefas

Bem-vindo! Este repositório contém uma API simples para gerenciamento de tarefas, construída com Fastify, TypeScript e Drizzle ORM. Abaixo você encontrará uma explicação detalhada das tecnologias utilizadas, estrutura de pastas e comandos para executar o projeto localmente. 🧭

---

## 🧩 Tecnologias utilizadas

- ⚡ **Fastify**: framework web rápido e leve para Node.js, usado para criar rotas e gerenciar requests/responses.
- 🟦 **TypeScript**: tipagem estática para JavaScript, melhora a qualidade e manutenção do código.
- 🗄️ **Drizzle ORM**: ORM moderno para TypeScript/Node.js usado para definir schema e interagir com o banco.
- 🧪 **drizzle-kit**: ferramentas auxiliares do Drizzle para gerar migrations, executar seed e abrir studio.
- 💾 **SQLite**: banco de dados local (arquivo) configurado via `drizzle.config.ts` com `dialect: "sqlite"`.
- 🔐 **dotenv**: carregamento de variáveis de ambiente a partir de um arquivo `.env`.
- 📦 **tsx** / **tsup**: utilitários para executar TypeScript em desenvolvimento e empacotar (build).
- 🔗 **@libsql/client**: cliente incluído no `package.json` (dependendo da configuração, pode ser utilizado para conexões LibSQL).

---

## 🗂 Estrutura de pastas

- `drizzle.config.ts` - configuração do Drizzle (out, schema, dialect, dbCredentials).
- `package.json` - scripts e dependências do projeto.
- `tsconfig.json` - configuração do TypeScript.
- `drizzle/` - pasta gerada pelo drizzle-kit (migrations, snapshots, etc.).
- `src/` - código fonte da aplicação:
  - `src/index.ts` - ponto de entrada da aplicação (inicia o servidor Fastify).
  - `src/db/` - configuração do DB e schema:
    - `src/db/drizzle.ts` - inicialização/cliente do Drizzle.
    - `src/db/schema.ts` - definição das tabelas e modelos.
    - `src/db/seed.ts` - script para popular dados iniciais.
  - `src/routes/` - rotas da API:
    - `src/routes/index.ts` - agregador de rotas.
    - `src/routes/tasks/` - rotas relacionadas a tarefas:
      - `create-tasks.route.ts`
      - `delete-tasks.route.ts`
      - `list-tasks.route.ts`
      - `update-task.route.ts`

> Observação: a estrutura acima é a organização atual do repositório. Ajuste conforme novas features.

---

## ⚙️ Configuração de ambiente

Crie um arquivo `.env` na raiz do projeto com as variáveis necessárias. Exemplo mínimo:

```
# Exemplo .env
DB_FILE_NAME=./database.sqlite
PORT=3000
```

- `DB_FILE_NAME`: caminho para o arquivo SQLite (usado em `drizzle.config.ts`).
- `PORT` (opcional): porta HTTP onde o Fastify irá rodar.

---

## 🧭 Scripts úteis (npm)

- `npm run dev` - inicia o servidor em modo desenvolvimento (via `tsx --watch src/index.ts`).
- `npm run build` - empacota o projeto com `tsup` (gera `dist/`).
- `npm start` - executa o build (`node dist/index.js`).
- `npm run db:studio` - abre o Studio do `drizzle-kit` para inspecionar o DB.
- `npm run db:generate` - gera artefatos do Drizzle (se aplicável).
- `npm run db:migrate` - executa migrations gerenciadas pelo `drizzle-kit`.
- `npm run db:seed` - executa `tsx src/db/seed.ts` para popular dados iniciais.

---

## ▶️ Como executar localmente

1. Clone o repositório e acesse a pasta:

```bash
git clone <repo-url>
cd api-fastify
```

2. Instale dependências:

```bash
npm install
```

3. Crie o `.env` conforme a seção anterior (ex.: `DB_FILE_NAME=./database.sqlite`).

4. Rodar em desenvolvimento (auto-reload):

```bash
npm run dev
```

5. Abrir o Drizzle Studio (se quiser inspecionar/editar o DB):

```bash
npm run db:studio
```

6. Popular dados iniciais (seed):

```bash
npm run db:seed
```

7. Build e start (produção):

```bash
npm run build
npm start
```

---

## 📌 Observações importantes

- O projeto está configurado para usar `sqlite` via `drizzle.config.ts` — ver `dialect: "sqlite"` e `dbCredentials.url` lendo `process.env.DB_FILE_NAME`.
- Se quiser usar outro banco (Postgres, MySQL, LibSQL), atualize `drizzle.config.ts` e as dependências conforme necessário.
- `@libsql/client` está presente nas dependências — avalie se é usado ou removível dependendo do provedor escolhido.

---

## 🛠️ Dicas de desenvolvimento

- Rotas e handlers estão em `src/routes/` — siga o padrão existente ao adicionar novas rotas.
- Use o `drizzle-kit` para gerar/rodar migrations e abrir o studio.
- Mantenha o `schema` do Drizzle em `src/db/schema.ts` e execute seed/migrations quando modificar o schema.

---

## 🤝 Como contribuir

- Crie uma branch com o prefixo `feature/` ou `fix/`.
- Abra PR descrevendo mudanças e comandos para reproduzir.
- Execute `npm run db:seed` se precisar de dados para testes locais.

---

## 📞 Contato

Se precisar de ajuda com o projeto, descreva o problema e envie instruções para reproduzir — eu posso ajudar a ajustar o `README` ou adicionar instruções específicas.

---

Obrigado por usar este projeto! 🌟
