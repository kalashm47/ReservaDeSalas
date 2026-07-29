import { z } from 'zod'

export const reservaSchema = z.object({
  salaId: z.number({
    error: 'Sala é obrigatória',
  }).min(1, 'Sala é obrigatória'),

  titulo: z.string({
    error: 'Título é obrigatório',
  })
    .min(1, 'Título é obrigatório')
    .max(100, 'Título muito longo'),

  descricao: z.string().optional().nullable(),

  participantes: z.number({
    error: 'Número de participantes é obrigatório',
  })
    .min(1, 'Mínimo 1 participante'),

  dataInicio: z.string({
    error: 'Data de início é obrigatória',
  })
    .datetime({ message: 'Data de início inválida' }),

  dataFim: z.string({
    error: 'Data de fim é obrigatória',
  })
    .datetime({ message: 'Data de fim inválida' }),
}).refine((data) => {
  const inicio = new Date(data.dataInicio)
  const fim = new Date(data.dataFim)

  return fim > inicio
}, {
  message: 'Data de fim deve ser maior que data de início',
  path: ['dataFim'],
})

export const salaSchema = z.object({
  nome: z.string({
    error: 'Nome é obrigatório',
  })
    .min(1, 'Nome é obrigatório')
    .max(50, 'Nome muito longo'),

  capacidade: z.number({
    error: 'Capacidade é obrigatória',
  })
    .min(1, 'Capacidade mínima é 1 pessoa'),
})

export type ReservaInput = z.infer<typeof reservaSchema>
export type SalaInput = z.infer<typeof salaSchema>