import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Buscar reservas por status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || 'todas'
    const salaId = searchParams.get('salaId')
    
    const now = new Date()
    let where: any = {}
    
    if (salaId) {
      where.salaId = parseInt(salaId)
    }
    
    // Filtrar por status
    if (status === 'em_andamento') {
      where = {
        ...where,
        status: 'ativa',
        dataInicio: { lte: now },
        dataFim: { gte: now }
      }
    } else if (status === 'proximas') {
      where = {
        ...where,
        status: 'ativa',
        dataInicio: { gt: now }
      }
    } else if (status === 'encerradas') {
      where = {
        ...where,
        OR: [
          { status: 'encerrada' },
          { dataFim: { lt: now } }
        ]
      }
    } else {
      // 'todas' - apenas filtrar por sala se especificado
      where = where
    }
    
    const reservas = await prisma.reserva.findMany({
      where,
      include: { sala: true },
      orderBy: { dataInicio: 'asc' }
    })
    
    return NextResponse.json(reservas)
  } catch (error) {
    console.error('Erro ao buscar reservas por status:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar reservas' },
      { status: 500 }
    )
  }
}