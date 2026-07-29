import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed...')

  // Criar salas
  const salas = await prisma.sala.createMany({
    data: [
      { nome: 'Sala A - Executiva', capacidade: 10 },
      { nome: 'Sala B - Reuniões', capacidade: 8 },
      { nome: 'Sala C - Treinamentos', capacidade: 20 },
      { nome: 'Sala D - Pequena', capacidade: 4 },
      { nome: 'Auditório', capacidade: 50 },
    ],
    skipDuplicates: true,
  })

  console.log(`✅ ${salas.count} salas criadas`)

  // Buscar salas para criar reservas
  const salasDb = await prisma.sala.findMany()

  if (salasDb.length > 0) {
    const now = new Date()
    const amanha = new Date(now)
    amanha.setDate(amanha.getDate() + 1)
    const depoisAmanha = new Date(now)
    depoisAmanha.setDate(depoisAmanha.getDate() + 2)

    // Criar reservas de exemplo
    await prisma.reserva.createMany({
      data: [
        {
          salaId: salasDb[0].id,
          titulo: 'Reunião de Planejamento',
          descricao: 'Planejamento do próximo sprint',
          participantes: 5,
          dataInicio: new Date(now.setHours(10, 0, 0, 0)),
          dataFim: new Date(now.setHours(12, 0, 0, 0)),
          status: 'ativa',
        },
        {
          salaId: salasDb[1].id,
          titulo: 'Entrevista com Candidato',
          descricao: 'Entrevista técnica',
          participantes: 3,
          dataInicio: new Date(amanha.setHours(14, 0, 0, 0)),
          dataFim: new Date(amanha.setHours(15, 0, 0, 0)),
          status: 'ativa',
        },
        {
          salaId: salasDb[2].id,
          titulo: 'Treinamento de Equipe',
          descricao: 'Treinamento de onboarding',
          participantes: 15,
          dataInicio: new Date(depoisAmanha.setHours(9, 0, 0, 0)),
          dataFim: new Date(depoisAmanha.setHours(17, 0, 0, 0)),
          status: 'ativa',
        },
      ],
    })

    console.log('✅ Reservas de exemplo criadas')
  }

  console.log('🎉 Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })