import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { reservaSchema } from '../../../lib/validations'

// GET - Listar reservas
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const salaId = searchParams.get('salaId')
    
    const where = salaId ? { salaId: parseInt(salaId) } : {}
    
    const reservas = await prisma.reserva.findMany({
      where,
      include: { sala: true },
      orderBy: { dataInicio: 'asc' }
    })
    
    return NextResponse.json(reservas)
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao buscar reservas' },
      { status: 500 }
    )
  }
}

// POST - Criar reserva
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = reservaSchema.parse(body)
    
    // Verificar conflito
    const conflito = await prisma.reserva.findFirst({
      where: {
        salaId: validated.salaId,
        OR: [
          {
            AND: [
              { dataInicio: { lte: new Date(validated.dataInicio) } },
              { dataFim: { gt: new Date(validated.dataInicio) } }
            ]
          },
          {
            AND: [
              { dataInicio: { lt: new Date(validated.dataFim) } },
              { dataFim: { gte: new Date(validated.dataFim) } }
            ]
          }
        ]
      }
    })
    
    if (conflito) {
      return NextResponse.json(
        { error: 'Conflito de horário com outra reserva' },
        { status: 409 }
      )
    }
    
    // Verificar capacidade
    const sala = await prisma.sala.findUnique({
      where: { id: validated.salaId }
    })
    
    if (sala && validated.participantes > sala.capacidade) {
      return NextResponse.json(
        { error: `Capacidade máxima da sala é ${sala.capacidade} pessoas` },
        { status: 400 }
      )
    }
    
    const reserva = await prisma.reserva.create({
      data: {
        ...validated,
        dataInicio: new Date(validated.dataInicio),
        dataFim: new Date(validated.dataFim)
      },
      include: { sala: true }
    })
    
    return NextResponse.json(reserva, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao criar reserva' },
      { status: 500 }
    )
  }
}