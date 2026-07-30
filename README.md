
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

### 📈 Quando pensar em escalar?

| Cenário | Quando considerar |
|---------|-------------------|
| Mais de 500 reservas por dia | Começar a otimizar consultas |
| Mais de 50 usuários simultâneos | Pensar em cache e filas |
| Crescimento de 10x no próximo ano | Planejar arquitetura de longo prazo |
| Time de desenvolvimento cresce | Separar responsabilidades |

---

### 1. No Banco de Dados

#### O que funciona hoje
O PostgreSQL do Supabase dá conta de um volume médio de reservas. As consultas são simples e os índices ajudam a manter tudo rápido.

#### O que podemos fazer quando crescer

**📊 Leitura e escrita separadas**
Quando muitas pessoas estiverem consultando reservas ao mesmo tempo, podemos criar réplicas de leitura. O banco principal cuida das escritas (criar, editar, deletar) e as réplicas respondem às listagens e buscas. Isso distribui a carga e mantém tudo estável.

**🗂️ Particionar por data**
Reservas antigas podem ser movidas para partições separadas por mês ou ano. Assim, consultas diárias só acessam dados recentes, e o sistema fica mais rápido.

**⚡ Índices estratégicos**
Alguns índices extras podem acelerar consultas comuns como "reservas da sala X nas próximas horas".

**🧠 Cache com Redis**
Em vez de consultar o banco toda vez que alguém pede a lista de reservas, podemos guardar os resultados em cache por alguns segundos. O Redis é um banco de dados em memória feito para isso, e reduz drasticamente a carga no PostgreSQL.

---

### 2. No Backend

#### O que funciona hoje
Next.js API Routes são ótimas para começar. Cada requisição é atendida rapidamente e o código é fácil de entender.

#### O que podemos fazer quando crescer

**⏱️ Rate Limiting**
Se algum usuário fizer muitas requisições em pouco tempo — por acidente ou com má intenção — podemos limitar a quantidade de chamadas por minuto. Isso protege o sistema contra picos e abusos.

**📨 Filas de processamento**
Algumas tarefas não precisam acontecer na hora exata: enviar notificações, atualizar estatísticas, gerar relatórios. Podemos colocar essas tarefas em uma fila e processá-las em segundo plano. O usuário final não precisa esperar por isso.

**🧩 Microserviços (se o time crescer)**
Se o time de desenvolvimento crescer, pode fazer sentido separar o sistema em serviços menores:
- `auth-service`: login e permissões
- `reservas-service`: lógica de agendamento
- `salas-service`: gestão de salas
- `notificacoes-service`: e-mails, lembretes

Cada time cuida do seu serviço, e eles se comunicam via API. Isso dá mais autonomia e evita que uma mudança quebre tudo.

---

### 3. No Frontend

#### O que funciona hoje
A interface é bonita, responsiva e usa componentes reutilizáveis. O carregamento é rápido para o volume atual.

#### O que podemos fazer quando crescer

**📦 Carregamento sob demanda**
Nem tudo precisa ser carregado de uma vez. Podemos usar lazy loading: a página carrega o essencial primeiro, e só depois carrega componentes que o usuário vai usar em seguida.

**📋 Listas virtuais**
Se a lista de reservas tiver milhares de itens, podemos usar uma técnica chamada virtualização: em vez de renderizar todos os itens de uma vez, renderizamos apenas o que cabe na tela. A lista "rola" suavemente e o navegador não trava.

**📱 PWA (Progressive Web App)**
Com algumas configurações, a aplicação pode funcionar como um app instalável no celular e até ter suporte offline parcial.

**🔄 Estado global com cache inteligente**
Com bibliotecas como React Query ou SWR, o frontend guarda em cache os dados que já foram carregados. Se o usuário voltar à mesma tela, os dados aparecem instantaneamente. A biblioteca também atualiza silenciosamente em segundo plano.

---

### 4. Na Infraestrutura

#### O que funciona hoje
Vercel + Supabase é uma combinação incrível para começar. Não precisamos nos preocupar com servidores.

#### O que podemos fazer quando crescer

**🌍 CDN global**
Servir os arquivos estáticos (HTML, CSS, JS) via uma CDN (como Cloudflare) faz com que eles cheguem mais rápido aos usuários em qualquer lugar do mundo.

**⚡ Edge Functions**
Algumas partes da aplicação podem rodar em servidores próximos ao usuário, reduzindo a latência. O Next.js já tem suporte a isso com `runtime: 'edge'`.

**📡 Monitoramento**
Ferramentas como Sentry (erros) e Datadog (performance) ajudam a detectar problemas antes dos usuários perceberem.

---

### 5. Segurança e Observabilidade

#### O que funciona hoje
O sistema tem validação de dados e trata erros de forma básica.

#### O que podemos fazer quando crescer

**🔐 Autenticação robusta**
Com NextAuth.js, podemos adicionar login com e-mail, Google, GitHub, etc. Também podemos ter perfis com diferentes permissões: admin, gerente, usuário comum.

**📝 Logs e auditoria**
Registrar quem fez o quê — quem criou, editou ou cancelou uma reserva. Isso ajuda a resolver problemas e entender o comportamento dos usuários.

**📊 Dashboards de métricas**
Ver em tempo real: quantas reservas por hora, quais salas são mais usadas, quantos conflitos estão acontecendo. Isso ajuda a tomar decisões melhores.

---

### 💡 Estratégia de Implementação

Ao invés de implementar tudo de uma vez, sugerimos uma abordagem gradual:

#### Fase 1: Otimizações leves (1-2 semanas)
- Adicionar índices no banco
- Configurar rate limiting
- Instalar um sistema de monitoramento básico (Sentry)

#### Fase 2: Ganhos de performance (2-4 semanas)
- Implementar cache com Redis
- Separar leitura e escrita (read replicas)
- Adicionar lazy loading no frontend

#### Fase 3: Preparação para escala (1-3 meses)
- Criar filas para processamento assíncrono
- Separar autenticação em serviço próprio
- Expandir monitoramento e alertas

#### Fase 4: Arquitetura distribuída (3-6 meses)
- Dividir em microserviços
- Distribuir globalmente
- Implementar disaster recovery

---

### 📊 Custos Aproximados

| Serviço | Mensal (fase 1-2) | Mensal (fase 3-4) |
|---------|-------------------|-------------------|
| Vercel (hospedagem) | $20-50 | $100-200 |
| Supabase (banco) | $25-50 | $100-300 |
| Redis (cache) | $10 | $30-50 |
| Monitoramento | $0-50 | $50-150 |
| CDN | $0-20 | $50-200 |
| **Total estimado** | **$55-180** | **$330-900** |

---

### ✅ Resumo

| O que temos hoje | Para onde podemos ir |
|------------------|----------------------|
| Monolito funcional | Arquitetura de serviços |
| Banco único | Leitura/escrita separadas + cache |
| API síncrona | Filas + processamento assíncrono |
| Frontend SPA | PWA + virtualização |
| Deploy manual | CI/CD automatizado |
| Sem monitoramento | Observabilidade completa |

---

O projeto atual já é uma base sólida. As ideias aqui são um **plano de crescimento**, não uma lista de pendências. Cada passo pode ser dado conforme a necessidade real do negócio, sem pressa e sem reescrever tudo de uma vez. 🚀
```

