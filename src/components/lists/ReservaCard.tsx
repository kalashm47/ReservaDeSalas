'use client';

import { formatDate, getStatusInfo } from '@/lib/utils';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Calendar, Users, Edit, Trash2, MapPin } from 'lucide-react';

interface Reserva {
  id: number;
  titulo: string;
  descricao: string | null;
  participantes: number;
  dataInicio: string;
  dataFim: string;
  status: string;
  sala: {
    nome: string;
    capacidade: number;
  };
}

interface ReservaCardProps {
  reserva: Reserva;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  viewMode?: 'grid' | 'list'; // <-- ADICIONADO
}

const statusColors = {
  'Em andamento': 'bg-green-100 text-green-800 border-green-200',
  'Agendada': 'bg-blue-100 text-blue-800 border-blue-200',
  'Encerrada': 'bg-gray-100 text-gray-800 border-gray-200',
  'Cancelada': 'bg-red-100 text-red-800 border-red-200',
};

export function ReservaCard({ reserva, onEdit, onDelete, viewMode = 'grid' }: ReservaCardProps) {
  const statusInfo = getStatusInfo(reserva.status, reserva.dataInicio, reserva.dataFim);
  const statusColor = statusColors[statusInfo.label as keyof typeof statusColors] || 'bg-gray-100 text-gray-800';

  // View em lista
  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-all duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {reserva.titulo}
              </h3>
              <Badge className={`${statusColor} border`}>
                {statusInfo.label}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {reserva.sala.nome}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(reserva.dataInicio)}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {reserva.participantes} participantes
              </span>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(reserva.id)}
              className="hover:bg-blue-50 hover:border-blue-200"
            >
              <Edit className="h-3 w-3 mr-1" />
              Editar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(reserva.id)}
              className="hover:bg-red-600"
            >
              <Trash2 className="h-3 w-3 mr-1" />
              Excluir
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // View em grid (padrão)
  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <div className={`h-1 transition-all duration-300 ${
        statusInfo.label === 'Em andamento' ? 'bg-green-500' :
        statusInfo.label === 'Agendada' ? 'bg-blue-500' :
        statusInfo.label === 'Encerrada' ? 'bg-gray-400' :
        'bg-red-500'
      }`} />
      
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                {reserva.titulo}
              </h3>
              <Badge className={`${statusColor} border text-xs whitespace-nowrap`}>
                {statusInfo.label}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {reserva.sala.nome}
            </p>
          </div>
        </div>

        {reserva.descricao && (
          <p className="text-sm text-gray-600 mt-3 line-clamp-2 border-l-2 border-blue-200 pl-3">
            {reserva.descricao}
          </p>
        )}

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
            <Calendar className="h-4 w-4 text-blue-500 flex-shrink-0" />
            <span className="font-medium">
              {formatDate(reserva.dataInicio)}
            </span>
            <span className="text-gray-400">→</span>
            <span className="font-medium">
              {formatDate(reserva.dataFim)}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="h-4 w-4 text-purple-500" />
              <span>
                <span className="font-medium">{reserva.participantes}</span> participantes
              </span>
            </div>
            <div className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
              Cap. {reserva.sala.capacidade}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100 flex justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(reserva.id)}
            className="hover:bg-blue-50 hover:text-blue-600"
          >
            <Edit className="h-3 w-3 mr-1" />
            Editar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(reserva.id)}
            className="hover:bg-red-50 hover:text-red-600 text-gray-500"
          >
            <Trash2 className="h-3 w-3 mr-1" />
            Excluir
          </Button>
        </div>
      </div>
    </div>
  );
}