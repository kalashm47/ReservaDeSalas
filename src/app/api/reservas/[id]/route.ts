import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { reservaSchema } from '@/lib/validations'
import { z } from 'zod'

// GET - Buscar reserva específica
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params  // <-- AWAIT AQUI
    const reservaId = parseInt(id)
    
    if (isNaN(reservaId)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      )
    }
    
    const reserva = await prisma.reserva.findUnique({
      where: { id: reservaId },
      include: { sala: true }
    })
    
    if (!reserva) {
      return NextResponse.json(
        { error: 'Reserva não encontrada' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(reserva)
  } catch (error) {
    console.error('Erro ao buscar reserva:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar reserva' },
      { status: 500 }
    )
  }
}

// PUT - Atualizar reserva
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params  // <-- AWAIT AQUI
    const reservaId = parseInt(id)
    
    if (isNaN(reservaId)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      )
    }
    
    const body = await request.json()
    const validated = reservaSchema.parse(body)
    
    const reservaExistente = await prisma.reserva.findUnique({
      where: { id: reservaId }
    })
    
    if (!reservaExistente) {
      return NextResponse.json(
        { error: 'Reserva não encontrada' },
        { status: 404 }
      )
    }
    
    const dataInicio = new Date(validated.dataInicio)
    const dataFim = new Date(validated.dataFim)
    
    // Verificar conflito ignorando a própria reserva
    const conflito = await prisma.reserva.findFirst({
      where: {
        salaId: validated.salaId,
        id: { not: reservaId },
        status: 'ativa',
        OR: [
          {
            AND: [
              { dataInicio: { lte: dataInicio } },
              { dataFim: { gt: dataInicio } }
            ]
          },
          {
            AND: [
              { dataInicio: { lt: dataFim } },
              { dataFim: { gte: dataFim } }
            ]
          },
          {
            AND: [
              { dataInicio: { gte: dataInicio } },
              { dataFim: { lte: dataFim } }
            ]
          }
        ]
      }
    })
    
    if (conflito) {
      return NextResponse.json(
        { 
          error: 'Conflito de horário detectado',
          message: `Já existe uma reserva para esta sala neste período: ${conflito.titulo}`
        },
        { status: 409 }
      )
    }
    
    const sala = await prisma.sala.findUnique({
      where: { id: validated.salaId }
    })
    
    if (!sala) {
      return NextResponse.json(
        { error: 'Sala não encontrada' },
        { status: 404 }
      )
    }
    
    if (validated.participantes > sala.capacidade) {
      return NextResponse.json(
        { 
          error: 'Capacidade excedida',
          message: `A sala ${sala.nome} tem capacidade máxima de ${sala.capacidade} pessoas`
        },
        { status: 400 }
      )
    }
    
    const reservaAtualizada = await prisma.reserva.update({
      where: { id: reservaId },
      data: {
        salaId: validated.salaId,
        titulo: validated.titulo,
        descricao: validated.descricao || null,
        participantes: validated.participantes,
        dataInicio,
        dataFim
      },
      include: { sala: true }
    })
    
    return NextResponse.json(reservaAtualizada)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Dados inválidos',
          details: error.issues 
        },
        { status: 400 }
      )
    }
    
    console.error('Erro ao atualizar reserva:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar reserva' },
      { status: 500 }
    )
  }
}

// DELETE - Remover reserva
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params  // <-- AWAIT AQUI
    const reservaId = parseInt(id)
    
    if (isNaN(reservaId)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      )
    }
    
    const reserva = await prisma.reserva.findUnique({
      where: { id: reservaId }
    })
    
    if (!reserva) {
      return NextResponse.json(
        { error: 'Reserva não encontrada' },
        { status: 404 }
      )
    }
    
    await prisma.reserva.delete({
      where: { id: reservaId }
    })
    
    return NextResponse.json(
      { message: 'Reserva removida com sucesso' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao remover reserva:', error)
    return NextResponse.json(
      { error: 'Erro ao remover reserva' },
      { status: 500 }
    )
  }
}