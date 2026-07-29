'use client';

import { useEffect, useState } from 'react';
import { reservasService, salasService } from '@/app/api/services/api';
import { ReservaCard } from '@/components/lists/ReservaCard';
import { ReservaForm } from '@/components/forms/ReservaForm';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { 
  Plus, 
  Calendar, 
  Clock, 
  LayoutGrid,
  List,
  Search
} from 'lucide-react';

interface Sala {
  id: number;
  nome: string;
  capacidade: number;
}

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

export default function Home() {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [salaFiltro, setSalaFiltro] = useState<string>('');
  const [statusFiltro, setStatusFiltro] = useState<string>('todas');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estados do modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReserva, setEditingReserva] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const statusOptions = [
    { value: 'todas', label: 'Todas as reservas' },
    { value: 'em_andamento', label: '🟢 Em andamento' },
    { value: 'proximas', label: '📅 Próximas' },
    { value: 'encerradas', label: '✅ Encerradas' },
  ];

  useEffect(() => {
    loadData();
  }, [salaFiltro, statusFiltro]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      const [salasRes, reservasRes] = await Promise.all([
        salasService.list(),
        statusFiltro === 'todas' 
          ? reservasService.list(salaFiltro ? parseInt(salaFiltro) : undefined)
          : reservasService.getByStatus(statusFiltro, salaFiltro ? parseInt(salaFiltro) : undefined),
      ]);

      setSalas(salasRes.data);
      setReservas(reservasRes.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  // Abrir modal para nova reserva
  const handleNewReserva = () => {
    setEditingReserva(null);
    setIsModalOpen(true);
  };

  // Abrir modal para editar reserva
  const handleEdit = (id: number) => {
    const reserva = reservas.find(r => r.id === id);
    if (reserva) {
      setEditingReserva({
        ...reserva,
        dataInicio: new Date(reserva.dataInicio).toISOString().slice(0, 16),
        dataFim: new Date(reserva.dataFim).toISOString().slice(0, 16),
      });
      setIsModalOpen(true);
    }
  };

  // Excluir reserva com confirmação
  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir esta reserva?')) return;
    
    try {
      setIsDeleting(true);
      await reservasService.delete(id);
      await loadData();
      alert('✅ Reserva excluída com sucesso!');
    } catch (err: any) {
      alert(err.response?.data?.error || 'Erro ao excluir reserva');
    } finally {
      setIsDeleting(false);
    }
  };

  // Callback após salvar reserva
  const handleModalSuccess = () => {
    loadData();
  };

  // Filtrar reservas por termo de busca
  const filteredReservas = reservas.filter((reserva) =>
    reserva.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reserva.sala.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (reserva.descricao?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  const salaOptions = [
    { value: '', label: 'Todas as salas' },
    ...salas.map((sala) => ({
      value: sala.id.toString(),
      label: `🏢 ${sala.nome} (${sala.capacidade} pessoas)`,
    })),
  ];

  // Estatísticas
  const stats = {
    total: reservas.length,
    emAndamento: reservas.filter(r => {
      const now = new Date();
      const inicio = new Date(r.dataInicio);
      const fim = new Date(r.dataFim);
      return r.status === 'ativa' && now >= inicio && now <= fim;
    }).length,
    proximas: reservas.filter(r => {
      const now = new Date();
      const inicio = new Date(r.dataInicio);
      return r.status === 'ativa' && inicio > now;
    }).length,
    encerradas: reservas.filter(r => {
      const now = new Date();
      const fim = new Date(r.dataFim);
      return r.status === 'encerrada' || fim < now;
    }).length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-8 w-8 bg-blue-600 rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="mt-6 text-gray-600 font-medium">Carregando reservas...</p>
          <p className="text-sm text-gray-400 mt-1">Por favor, aguarde</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header com Gradiente */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 shadow-xl">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white opacity-10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-white opacity-10 rounded-full"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                  <Calendar className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Reserva de Salas</h1>
                  <p className="text-blue-100 mt-1">Gerencie suas reservas de forma eficiente</p>
                </div>
              </div>
            </div>
            <Button 
              onClick={handleNewReserva} 
              className="mt-4 sm:mt-0 bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nova Reserva
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-green-50 rounded-xl shadow-sm p-4 border border-green-100 hover:shadow-md transition-shadow">
            <p className="text-sm text-green-600">Em andamento</p>
            <p className="text-2xl font-bold text-green-700">{stats.emAndamento}</p>
          </div>
          <div className="bg-blue-50 rounded-xl shadow-sm p-4 border border-blue-100 hover:shadow-md transition-shadow">
            <p className="text-sm text-blue-600">Próximas</p>
            <p className="text-2xl font-bold text-blue-700">{stats.proximas}</p>
          </div>
          <div className="bg-gray-50 rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <p className="text-sm text-gray-500">Encerradas</p>
            <p className="text-2xl font-bold text-gray-700">{stats.encerradas}</p>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar reservas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Select
                options={salaOptions}
                value={salaFiltro}
                onChange={(e) => setSalaFiltro(e.target.value)}
                className="min-w-[200px]"
              />
              <Select
                options={statusOptions}
                value={statusFiltro}
                onChange={(e) => setStatusFiltro(e.target.value)}
                className="min-w-[200px]"
              />
              <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-white shadow-sm text-blue-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'list' 
                      ? 'bg-white shadow-sm text-blue-600' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Erro */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-6 flex items-center gap-3">
            <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-red-600 text-lg">⚠️</span>
            </div>
            <div>
              <p className="font-medium">Ops! Algo deu errado</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
          </div>
        )}

        {/* Listagem */}
        {filteredReservas.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
              <Clock className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Nenhuma reserva encontrada
            </h3>
            <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">
              {searchTerm || salaFiltro || statusFiltro !== 'todas'
                ? 'Tente ajustar os filtros ou a busca'
                : 'Clique em "Nova Reserva" para criar sua primeira reserva'}
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
          }>
            {filteredReservas.map((reserva) => (
              <ReservaCard
                key={reserva.id}
                reserva={reserva}
                onEdit={handleEdit}
                onDelete={handleDelete}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        {filteredReservas.length > 0 && (
          <div className="mt-8 flex items-center justify-between text-sm text-gray-500 border-t border-gray-200 pt-6">
            <p>
              Mostrando <span className="font-semibold text-gray-700">{filteredReservas.length}</span> reserva{filteredReservas.length > 1 ? 's' : ''}
            </p>
            <p className="text-xs">
              Atualizado em {new Date().toLocaleString('pt-BR')}
            </p>
          </div>
        )}
      </div>

      {/* Modal de Reserva */}
      <ReservaForm
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingReserva(null);
        }}
        onSuccess={handleModalSuccess}
        editingId={editingReserva?.id}
        initialData={editingReserva}
      />
    </div>
  );
}