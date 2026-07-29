import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/prisma'
import { salaSchema } from '../../../lib/validations'
import { z } from 'zod'

// GET - Listar todas as salas
export async function GET() {
  try {
    const salas = await prisma.sala.findMany({
      orderBy: { nome: 'asc' },
      include: {
        _count: {
          select: { reservas: true }
        }
      }
    })
    
    return NextResponse.json(salas)
  } catch (error) {
    console.error('Erro ao buscar salas:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar salas' },
      { status: 500 }
    )
  }
}

// POST - Criar uma sala
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = salaSchema.parse(body)
    
    // Verificar se já existe sala com mesmo nome
    const salaExistente = await prisma.sala.findUnique({
      where: { nome: validated.nome }
    })
    
    if (salaExistente) {
      return NextResponse.json(
        { error: 'Já existe uma sala com este nome' },
        { status: 409 }
      )
    }
    
    const sala = await prisma.sala.create({
      data: validated
    })
    
    return NextResponse.json(sala, { status: 201 })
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
    
    console.error('Erro ao criar sala:', error)
    return NextResponse.json(
      { error: 'Erro ao criar sala' },
      { status: 500 }
    )
  }
}