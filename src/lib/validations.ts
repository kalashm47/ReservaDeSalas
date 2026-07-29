import { z } from 'zod'

export const reservaSchema = z.object({
  salaId: z.number().min(1, 'Sala é obrigatória'),
  titulo: z.string().min(1, 'Título é obrigatório'),
  descricao: z.string().optional(),
  participantes: z.number().min(1, 'Mínimo 1 participante'),
  dataInicio: z.string().datetime(),
  dataFim: z.string().datetime(),
}).refine((data) => new Date(data.dataFim) > new Date(data.dataInicio), {
  message: 'Data fim deve ser maior que data início',
  path: ['dataFim'],
})

export const salaSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  capacidade: z.number().min(1, 'Capacidade mínima 1'),
})