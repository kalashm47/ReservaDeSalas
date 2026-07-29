import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function getStatusInfo(status: string, dataInicio: string, dataFim: string) {
  const now = new Date();
  const inicio = new Date(dataInicio);
  const fim = new Date(dataFim);

  if (status === 'cancelada') {
    return { label: 'Cancelada', variant: 'destructive' };
  }
  if (status === 'encerrada' || fim < now) {
    return { label: 'Encerrada', variant: 'secondary' };
  }
  if (now >= inicio && now <= fim) {
    return { label: 'Em andamento', variant: 'default' };
  }
  if (now < inicio) {
    return { label: 'Agendada', variant: 'outline' };
  }
  return { label: status, variant: 'secondary' };
}