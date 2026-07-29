# 📋 Sistema de Reserva de Salas

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)

Sistema completo para gestão de reservas de salas, desenvolvido como parte de um teste prático. A aplicação permite criar, listar, editar e remover reservas, com validação de conflitos de horário e capacidade das salas.

---

## 🚀 Deploy

**Link do Deploy:** [https://seu-projeto.vercel.app](https://seu-projeto.vercel.app)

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

### ⭐ Diferenciais

- [ ] Autenticação
- [ ] Testes da regra de conflito
- [ ] Visualização em timeline/calendário

---

## 🚀 Como Rodar do Zero

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Passo a Passo

#### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/reserva-de-salas.git
cd reserva-de-salas
