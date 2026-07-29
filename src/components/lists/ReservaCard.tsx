'use client';

import { formatDate, getStatusInfo } from '@/lib/utils';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/Card';
import { Calendar, Users, Edit, Trash2 } from 'lucide-react';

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
}

export function ReservaCard({ reserva, onEdit, onDelete }: ReservaCardProps) {
  const statusInfo = getStatusInfo(reserva.status, reserva.dataInicio, reserva.dataFim);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{reserva.titulo}</CardTitle>
            <p className="text-sm text-gray-500 mt-1">
              Sala: {reserva.sala.nome}
            </p>
          </div>
          <Badge variant={statusInfo.variant as any}>
            {statusInfo.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {reserva.descricao && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {reserva.descricao}
          </p>
        )}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>
              {formatDate(reserva.dataInicio)} - {formatDate(reserva.dataFim)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="h-4 w-4" />
            <span>
              {reserva.participantes} participantes (Capacidade: {reserva.sala.capacidade})
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(reserva.id)}
        >
          <Edit className="h-4 w-4 mr-1" />
          Editar
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(reserva.id)}
        >
          <Trash2 className="h-4 w-4 mr-1" />
          Excluir
        </Button>
      </CardFooter>
    </Card>
  );
}