import { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { TaskState, StateFormData, StateFilters, PaginationData } from './types';
import MainNavigation from '../../components/ui/MainNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import StateStats from './components/StateStats';
import StateModal from './components/StateModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import StateList from './components/StateList';
import SearchAndFilter from './components/SearchAndFilter';
import Pagination from './components/Pagination';
import { getAllStates, createStatus, updateStatus, deleteStatus } from '../../services/stateService';
import { transformStateToUI, transformStateToAPI } from '../../services/types/api';
import { CardSkeleton } from './components/StateCard';

const StateManagement = () => {
  const [states, setStates] = useState<TaskState[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingState, setEditingState] = useState<TaskState | undefined>();
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    isOpen: boolean;
    stateId: string;
    stateName: string;
    usageCount: number;
  }>({
    isOpen: false,
    stateId: '',
    stateName: '',
    usageCount: 0
  });

  const [filters, setFilters] = useState<StateFilters>({
    search: ''
  });

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Fetch states from API
  useEffect(() => {
    const fetchStates = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getAllStates(1);
        
        if (response.statusResponse && response.data) {
          const transformedStates = response.data.map(transformStateToUI);
          setStates(transformedStates);
        } else {
          setError(response.error || 'Error al cargar los estados');
        }
      } catch (err: any) {
        setError(err.message || 'Error desconocido al cargar los estados');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStates();
  }, []);

  const filteredStates = useMemo(() => {
    return states.filter(state => {
      const matchesSearch = !filters.search ||
        state.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        state.description.toLowerCase().includes(filters.search.toLowerCase());

      return matchesSearch;
    });
  }, [states, filters]);

  const paginatedStates = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredStates.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredStates, currentPage]);

  const pagination: PaginationData = {
    currentPage,
    totalPages: Math.ceil(filteredStates.length / itemsPerPage),
    totalItems: filteredStates.length,
    itemsPerPage
  };

  const handleCreateState = () => {
    setModalMode('create');
    setEditingState(undefined);
    setIsModalOpen(true);
  };

  const handleEditState = (state: TaskState) => {
    setModalMode('edit');
    setEditingState(state);
    setIsModalOpen(true);
  };

  const handleDeleteState = (id: string) => {
    const state = states.find(s => s.id === id);
    if (state) {
      setDeleteConfirmation({
        isOpen: true,
        stateId: id,
        stateName: state.name,
        usageCount: state.usageCount
      });
    }
  };

  const confirmDelete = async () => {
    try {
      const response = await deleteStatus(parseInt(deleteConfirmation.stateId));
      
      if (response.statusResponse) {
        setStates(prev => prev.filter(s => s.id !== deleteConfirmation.stateId));
        setDeleteConfirmation({ isOpen: false, stateId: '', stateName: '', usageCount: 0 });
        setSelectedIds(prev => prev.filter(id => id !== deleteConfirmation.stateId));
      } else {
        setError(response.error || 'Error al eliminar el estado');
      }
    } catch (err: any) {
      setError(err.message || 'Error al eliminar el estado');
    }
  };

  const handleSubmitState = async (formData: StateFormData) => {
    try {
      if (modalMode === 'create') {
        const response = await createStatus({ Name: formData.name });
        
        if (response.statusResponse) {
          // Refetch states after creation
          const statesResponse = await getAllStates(1);
          if (statesResponse.statusResponse && statesResponse.data) {
            const transformedStates = statesResponse.data.map(transformStateToUI);
            setStates(transformedStates);
          }
        } else {
          setError(response.error || 'Error al crear el estado');
        }
      } else if (editingState) {
        const updateData = transformStateToAPI({
          id: editingState.id,
          name: formData.name,
          createdAt: editingState.createdAt,
          updatedAt: new Date()
        });

        const response = await updateStatus(updateData);
        
        if (response.statusResponse) {
          // Refetch states after update
          const statesResponse = await getAllStates(1);
          if (statesResponse.statusResponse && statesResponse.data) {
            const transformedStates = statesResponse.data.map(transformStateToUI);
            setStates(transformedStates);
          }
        } else {
          setError(response.error || 'Error al actualizar el estado');
        }
      }

      setIsModalOpen(false);
      setEditingState(undefined);
    } catch (err: any) {
      setError(err.message || 'Error al guardar el estado');
    }
  };

  const handleToggleActive = (id: string) => {
    setStates(prev => prev.map(state =>
      state.id === id
        ? { ...state, isActive: !state.isActive, updatedAt: new Date() }
        : state
    ));
  };

  const handleSelectState = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(selectedId => selectedId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === paginatedStates.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedStates.map(state => state.id));
    }
  };

  const handleFiltersChange = (newFilters: StateFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({ search: '' });
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Gestión de Estados - Task Manager Pro</title>
        </Helmet>
        <div className="min-h-screen bg-background">
          <MainNavigation />
          <main className="pt-[60px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Breadcrumb Skeleton */}
              <div className="mb-6 h-6 w-56 bg-muted animate-pulse rounded" />

              {/* Header Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="space-y-2">
                  <div className="h-9 w-72 bg-muted animate-pulse rounded" />
                  <div className="h-5 w-96 bg-muted animate-pulse rounded" />
                </div>
                <div className="h-10 w-40 bg-muted animate-pulse rounded" />
              </div>

              {/* Stats Skeleton */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-card border border-border rounded-lg p-6 space-y-2">
                    <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                    <div className="h-8 w-16 bg-muted animate-pulse rounded" />
                  </div>
                ))}
              </div>

              {/* Search Filter Skeleton */}
              <div className="bg-card border border-border rounded-lg p-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-10 bg-muted animate-pulse rounded" />
                  <div className="h-10 w-32 bg-muted animate-pulse rounded" />
                </div>
              </div>

              {/* Cards Grid Skeleton */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <CardSkeleton key={index} />
                ))}
              </div>

              {/* Pagination Skeleton */}
              <div className="flex items-center justify-between">
                <div className="h-5 w-48 bg-muted animate-pulse rounded" />
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 bg-muted animate-pulse rounded" />
                  <div className="h-9 w-9 bg-muted animate-pulse rounded" />
                  <div className="h-9 w-9 bg-muted animate-pulse rounded" />
                </div>
              </div>
            </div>
          </main>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Gestión de Estados - Task Manager Pro</title>
        <meta
          name="description"
          content="Administra y personaliza los estados de tus tareas para optimizar tu flujo de trabajo"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <MainNavigation />

        <main className="pt-[60px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
              <BreadcrumbNavigation 
                items={[
                  { label: 'Inicio', path: '/' },
                  { label: 'Gestión de Estados', path: '/state-management' }
                ]}
              />
            </div>

            {error && (
              <div className="mb-6 bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-center gap-3">
                <Icon name="AlertCircle" size={20} className="text-destructive" />
                <p className="text-sm font-medium text-destructive">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-destructive hover:text-destructive/80"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Gestión de Estados
                </h1>
                <p className="text-muted-foreground">
                  Administra y personaliza los estados de tus tareas
                </p>
              </div>

              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={handleCreateState}
              >
                Nuevo Estado
              </Button>
            </div>

            <StateStats states={states} />

            <SearchAndFilter
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onReset={handleResetFilters}
            />

            <StateList
              states={paginatedStates}
              onEdit={handleEditState}
              onDelete={handleDeleteState}
              onToggleActive={handleToggleActive}
              selectedIds={selectedIds}
              onSelectState={handleSelectState}
            />

            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>
        </main>

        <StateModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingState(undefined);
          }}
          onSubmit={handleSubmitState}
          initialData={editingState}
          mode={modalMode}
        />

        <DeleteConfirmation
          isOpen={deleteConfirmation.isOpen}
          onClose={() => setDeleteConfirmation({ isOpen: false, stateId: '', stateName: '', usageCount: 0 })}
          onConfirm={confirmDelete}
          stateName={deleteConfirmation.stateName}
          usageCount={deleteConfirmation.usageCount}
        />
      </div>
    </>
  );
};

export default StateManagement;