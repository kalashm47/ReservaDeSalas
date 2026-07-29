import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { salaSchema } from '@/lib/validations'
import { z } from 'zod'

// GET - Buscar sala específica
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params  // <-- AWAIT AQUI
    const salaId = parseInt(id)
    
    if (isNaN(salaId)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      )
    }
    
    const sala = await prisma.sala.findUnique({
      where: { id: salaId },
      include: {
        reservas: {
          orderBy: { dataInicio: 'asc' }
        }
      }
    })
    
    if (!sala) {
      return NextResponse.json(
        { error: 'Sala não encontrada' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(sala)
  } catch (error) {
    console.error('Erro ao buscar sala:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar sala' },
      { status: 500 }
    )
  }
}

// PUT - Atualizar sala
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params  // <-- AWAIT AQUI
    const salaId = parseInt(id)
    
    if (isNaN(salaId)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      )
    }
    
    const body = await request.json()
    const validated = salaSchema.parse(body)
    
    const salaExistente = await prisma.sala.findUnique({
      where: { id: salaId }
    })
    
    if (!salaExistente) {
      return NextResponse.json(
        { error: 'Sala não encontrada' },
        { status: 404 }
      )
    }
    
    const salaComNome = await prisma.sala.findFirst({
      where: {
        nome: validated.nome,
        id: { not: salaId }
      }
    })
    
    if (salaComNome) {
      return NextResponse.json(
        { error: 'Já existe uma sala com este nome' },
        { status: 409 }
      )
    }
    
    const sala = await prisma.sala.update({
      where: { id: salaId },
      data: validated
    })
    
    return NextResponse.json(sala)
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
    
    console.error('Erro ao atualizar sala:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar sala' },
      { status: 500 }
    )
  }
}

// DELETE - Remover sala
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params  // <-- AWAIT AQUI
    const salaId = parseInt(id)
    
    if (isNaN(salaId)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      )
    }
    
    const sala = await prisma.sala.findUnique({
      where: { id: salaId },
      include: {
        _count: {
          select: { reservas: true }
        }
      }
    })
    
    if (!sala) {
      return NextResponse.json(
        { error: 'Sala não encontrada' },
        { status: 404 }
      )
    }
    
    if (sala._count.reservas > 0) {
      return NextResponse.json(
        { 
          error: 'Não é possível remover a sala',
          message: 'A sala possui reservas associadas'
        },
        { status: 409 }
      )
    }
    
    await prisma.sala.delete({
      where: { id: salaId }
    })
    
    return NextResponse.json(
      { message: 'Sala removida com sucesso' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Erro ao remover sala:', error)
    return NextResponse.json(
      { error: 'Erro ao remover sala' },
      { status: 500 }
    )
  }
}