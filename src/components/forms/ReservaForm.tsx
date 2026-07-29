'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { reservasService, salasService } from '@/app/api/services/api';
import { Button } from '@/components/ui/Button';
import { X, Calendar, Users, MapPin, Clock } from 'lucide-react';

const reservaFormSchema = z.object({
  salaId: z.number().min(1, 'Selecione uma sala'),
  titulo: z.string().min(1, 'Título é obrigatório'),
  descricao: z.string().optional(),
  participantes: z.number().min(1, 'Mínimo 1 participante'),
  dataInicio: z.string().min(1, 'Data de início é obrigatória'),
  dataFim: z.string().min(1, 'Data de fim é obrigatória'),
}).refine((data) => {
  const inicio = new Date(data.dataInicio);
  const fim = new Date(data.dataFim);
  return fim > inicio;
}, {
  message: 'Data de fim deve ser maior que data de início',
  path: ['dataFim'],
});

type ReservaFormData = z.infer<typeof reservaFormSchema>;

interface ReservaFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  editingId?: number | null;
  initialData?: any;
}

export function ReservaForm({ isOpen, onClose, onSuccess, editingId, initialData }: ReservaFormProps) {
  const [loading, setLoading] = useState(false);
  const [salas, setSalas] = useState<any[]>([]);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ReservaFormData>({
    resolver: zodResolver(reservaFormSchema),
    defaultValues: {
      salaId: initialData?.salaId || 0,
      titulo: initialData?.titulo || '',
      descricao: initialData?.descricao || '',
      participantes: initialData?.participantes || 1,
      dataInicio: initialData?.dataInicio || '',
      dataFim: initialData?.dataFim || '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      loadSalas();
      if (initialData) {
        reset(initialData);
      }
    }
  }, [isOpen, initialData, reset]);

  const loadSalas = async () => {
    try {
      const response = await salasService.list();
      setSalas(response.data);
    } catch (error) {
      console.error('Erro ao carregar salas:', error);
    }
  };

  const onSubmit = async (data: ReservaFormData) => {
    try {
      setLoading(true);
      setError('');

      const payload = {
        ...data,
        dataInicio: new Date(data.dataInicio).toISOString(),
        dataFim: new Date(data.dataFim).toISOString(),
      };

      if (editingId) {
        await reservasService.update(editingId, payload);
      } else {
        await reservasService.create(payload);
      }

      onSuccess();
      onClose();
      reset();
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.response?.data?.message || 'Erro ao salvar reserva';
      setError(errorMessage);
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-2xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {editingId ? 'Editar Reserva' : 'Nova Reserva'}
                </h2>
                <p className="text-blue-100 text-sm">
                  {editingId ? 'Atualize os dados da reserva' : 'Preencha os dados para criar uma nova reserva'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-3">
              <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-red-600">⚠️</span>
              </div>
              <div>
                <p className="font-medium">Erro ao criar reserva</p>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          {/* Sala */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <MapPin className="h-4 w-4 inline mr-1" />
              Sala
            </label>
            <select
              {...register('salaId', { valueAsNumber: true })}
              className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={0}>Selecione uma sala</option>
              {salas.map((sala) => (
                <option key={sala.id} value={sala.id}>
                  {sala.nome} (Capacidade: {sala.capacidade})
                </option>
              ))}
            </select>
            {errors.salaId && (
              <p className="text-sm text-red-500 mt-1">{errors.salaId.message}</p>
            )}
          </div>

          {/* Título */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Título
            </label>
            <input
              {...register('titulo')}
              type="text"
              placeholder="Ex: Reunião de Planejamento"
              className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.titulo && (
              <p className="text-sm text-red-500 mt-1">{errors.titulo.message}</p>
            )}
          </div>

          {/* Descrição */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descrição (opcional)
            </label>
            <textarea
              {...register('descricao')}
              rows={3}
              placeholder="Descreva o objetivo da reserva..."
              className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* Participantes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Users className="h-4 w-4 inline mr-1" />
              Número de Participantes
            </label>
            <input
              {...register('participantes', { valueAsNumber: true })}
              type="number"
              min="1"
              className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.participantes && (
              <p className="text-sm text-red-500 mt-1">{errors.participantes.message}</p>
            )}
          </div>

          {/* Data e Hora */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Clock className="h-4 w-4 inline mr-1" />
                Data de Início
              </label>
              <input
                {...register('dataInicio')}
                type="datetime-local"
                className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.dataInicio && (
                <p className="text-sm text-red-500 mt-1">{errors.dataInicio.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Clock className="h-4 w-4 inline mr-1" />
                Data de Fim
              </label>
              <input
                {...register('dataFim')}
                type="datetime-local"
                className="w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.dataFim && (
                <p className="text-sm text-red-500 mt-1">{errors.dataFim.message}</p>
              )}
            </div>
          </div>

          {/* Ações */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              isLoading={loading}
            >
              {editingId ? 'Atualizar' : 'Criar'} Reserva
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}