
# 📋 Sistema de Reserva de Salas

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)

Sistema completo para gestão de reservas de salas, desenvolvido como parte de um teste prático. A aplicação permite criar, listar, editar e remover reservas, com validação de conflitos de horário e capacidade das salas.

---

## 🚀 Deploy

**Link do Deploy:** [https://reserva-de-salas-psi.vercel.app/](https://reserva-de-salas-psi.vercel.app/)

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia | Versão |
|--------|------------|--------|
| **Framework** | Next.js | 16.2.12 |
| **Linguagem** | TypeScript | 5.x |
| **Banco de Dados** | PostgreSQL (Supabase) | - |
| **ORM** | Prisma | 6.19.3 |
| **Frontend** | React 19 + Tailwind CSS 4 | - |
| **Validação** | Zod | 4.4.3 |
| **Formulários** | React Hook Form | 7.83.0 |
| **Ícones** | Lucide React | - |
| **HTTP Client** | Axios | 1.19.0 |

---

## 📋 Funcionalidades

### ✅ Obrigatórias (O PISO)

- [x] **CRUD de reservas** — criar, listar, editar e remover
- [x] **Listagem com filtro por sala** e ordenação por horário
- [x] **Estados derivados da reserva:** em andamento agora, próximas, encerradas
- [x] **Validação de entrada** (campos obrigatórios, fim > início)
- [x] **CRUD de salas** (nome, capacidade)
- [x] **Camada de API própria** com checagem de conflito no servidor
- [x] **Deploy acessível** (Vercel)

---

## 🚀 Como Rodar do Zero

### 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) 18+ 
- [Docker](https://www.docker.com/products/docker-desktop/) e Docker Compose
- npm ou yarn
- Git

---

### 🐳 Passo a Passo com Docker

#### 1. Clone o repositório

```bash
git clone https://github.com/kalashm47/ReservaDeSalas.git
cd ReservaDeSalas

#### 2. Configure as variáveis de ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env.local
```

#### 3. Suba o container PostgreSQL

```bash
# Inicie o PostgreSQL com Docker
docker-compose up -d
```

**Verifique se o container está rodando:**
```bash
docker ps
# Você deve ver um container chamado "reserva-salas-db"
```

#### 4. Instale as dependências

```bash
npm install
```

#### 5. Configure o banco de dados

```bash
# Gere o Prisma Client
npx prisma generate

# Execute as migrações
npx prisma db push

# Popule com dados de exemplo
npx prisma db seed
```

#### 6. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

#### 7. Acesse no navegador

```
http://localhost:3000
```

#### 8. (Opcional) Visualize o banco de dados

```bash
npx prisma studio
```

---

### 🔧 Comandos Docker Úteis

| Comando | Descrição |
|---------|-----------|
| `docker-compose up -d` | Sobe o container PostgreSQL |
| `docker-compose down` | Para e remove o container |
| `docker-compose logs -f` | Visualiza logs em tempo real |
| `docker ps` | Lista containers em execução |
| `docker stop reserva-salas-db` | Para o container |
| `docker start reserva-salas-db` | Inicia o container novamente |
| `docker rm reserva-salas-db` | Remove o container |
| `docker exec -it reserva-salas-db psql -U postgres` | Acessa o PostgreSQL via terminal |

---

### 🚀 Passo a Passo Rápido (Um Comando)

Se preferir, use o script de setup automático:

```bash
# Setup completo (instala dependências, sobe DB, migra e seed)
npm run setup

# Inicie o servidor
npm run dev
```

---

### ⚠️ Solução de Problemas

#### Erro: "Port 5432 already in use"

O PostgreSQL já está rodando na sua máquina. Soluções:

**Opção 1: Parar PostgreSQL local**
```bash
# Linux
sudo systemctl stop postgresql

# Mac
brew services stop postgresql

# Windows (como Administrador)
net stop postgresql
```

**Opção 2: Usar porta diferente**

Edite o arquivo `docker-compose.yml`:

```yaml
ports:
  - "5433:5432"  # Mude para 5433
```

E atualize `.env.local`:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/reserva_salas?schema=public"
```

#### Erro: "Docker não está rodando"

**Windows/Mac:**
- Abra o Docker Desktop
- Aguarde o ícone ficar verde

**Linux:**
```bash
sudo systemctl start docker
sudo systemctl enable docker  # Iniciar automaticamente
```

#### Erro: "Prisma Client not generated"

```bash
npx prisma generate
```

#### Erro: "Permission denied" no Linux

```bash
sudo chmod -R 777 node_modules
# Ou use sem sudo:
npm install --unsafe-perm
```

---

### 🗄️ Estrutura do Banco de Dados

O projeto usa PostgreSQL com as seguintes tabelas:

#### Tabela `Sala`
```sql
- id: INT (PK)
- nome: VARCHAR (UNIQUE)
- capacidade: INT
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP
```

#### Tabela `Reserva`
```sql
- id: INT (PK)
- salaId: INT (FK)
- titulo: VARCHAR
- descricao: VARCHAR (opcional)
- participantes: INT
- dataInicio: TIMESTAMP
- dataFim: TIMESTAMP
- status: VARCHAR (ativa/cancelada)
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP
```

**Índice único:** `(salaId, dataInicio, dataFim)` - evita conflitos de horário

---

### 🧪 Dados de Teste

O seed cria automaticamente:

#### Salas (5)
- Sala A - Executiva (10 pessoas)
- Sala B - Reuniões (5 pessoas)  
---

### 🔄 Alternar entre Local e Produção

#### Desenvolvimento (PostgreSQL local com Docker)
```bash
# .env.local
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/reserva_salas?schema=public"
DIRECT_URL="postgresql://postgres:postgres@localhost:5432/reserva_salas?schema=public"
```

#### Produção (Supabase)
```bash
# .env.production
DATABASE_URL="postgresql://postgres:[senha]@db.[projeto].supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:[senha]@db.[projeto].supabase.co:5432/postgres"
```

---

### 🧪 Testando a API

#### Criar uma reserva
```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Content-Type: application/json" \
  -d '{
    "salaId": 1,
    "titulo": "Nova Reunião",
    "descricao": "Discussão de projeto",
    "participantes": 4,
    "dataInicio": "2026-07-31T10:00:00.000Z",
    "dataFim": "2026-07-31T11:00:00.000Z"
  }'
```

#### Listar reservas
```bash
curl http://localhost:3000/api/reservas
```

#### Listar salas
```bash
curl http://localhost:3000/api/salas
```

---

### 📁 Estrutura do Projeto

```
ReservaDeSalas/
├── prisma/
│   ├── schema.prisma    # Definição do banco de dados
│   └── seed.ts          # Dados de exemplo
├── src/
│   ├── app/             # Rotas e páginas Next.js
│   ├── components/      # Componentes React
│   ├── lib/             # Utilitários e configurações
│   └── types/           # Definições TypeScript
├── public/              # Arquivos estáticos
├── docker-compose.yml   # Configuração do PostgreSQL
├── .env.example         # Modelo de variáveis de ambiente
├── package.json         # Dependências e scripts
└── README.md            # Este arquivo
```

---

### 🤝 Como Contribuir

1. Faça um Fork do projeto
2. Crie sua branch de feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request
---

### 🙏 Agradecimentos

- [Next.js](https://nextjs.org/)
- [Prisma](https://www.prisma.io/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vercel](https://vercel.com/)

  ## 🚀 Como Escalar Este Projeto

Este sistema foi projetado para ser simples, funcional e fácil de manter. Mas se um dia o negócio crescer — mais salas, mais reservas, mais pessoas usando ao mesmo tempo — aqui estão algumas ideias de como poderíamos evoluir o projeto sem precisar reescrever tudo do zero.

---

#Aqui está um resumo direto e bem formatado para o seu README:

---

### 🚀 Escalabilidade - Visão Geral

### 📊 Banco de Dados
- **Consultas otimizadas** com índices estratégicos
- **Particionamento por data** para reservas antigas
- **Cache com Redis** para reduzir carga no PostgreSQL
- **Réplicas de leitura** para cenários de alta consulta

### ⚙️ Backend
- **Rate Limiting** para proteção contra abusos
- **Filas de processamento** para tarefas assíncronas (notificações, relatórios)
- **Microserviços** (se time crescer): `auth`, `reservas`, `salas`, `notificacoes`

### 🖥️ Frontend
- **Lazy loading** para carregamento sob demanda
- **Listas virtuais** para grandes volumes de dados
- **PWA (Progressive Web App)** para suporte offline e instalação
- **Cache inteligente** com React Query/SWR

### 🏗️ Infraestrutura
- **CDN global** para entrega rápida de assets estáticos
- **Edge Functions** para baixa latência
- **Monitoramento** com Sentry (erros) e Datadog (performance)

### 🔐 Segurança & Observabilidade
- **Autenticação robusta** com NextAuth.js e perfis de acesso
- **Logs de auditoria** para rastrear ações dos usuários
- **Dashboards de métricas** para decisões baseadas em dados

---

### 📌 Quando agir?

| Cenário | Ação |
|---------|------|
| +500 reservas/dia | Otimizar consultas |
| +50 usuários simultâneos | Implementar cache e filas |
| Crescimento 10x no próximo ano | Planejar arquitetura de longo prazo |
| Time de desenvolvimento cresce | Separar em microserviços |

### ✅ Resumo

| O que temos hoje | Para onde podemos ir |
|------------------|----------------------|
| Monolito funcional | Arquitetura de serviços |
| Banco único | Leitura/escrita separadas + cache |
| API síncrona | Filas + processamento assíncrono |
| Frontend SPA | PWA + virtualização |
| Deploy manual | CI/CD automatizado |
| Sem monitoramento | Observabilidade completa |

```

