import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import MainNavigation from '../../components/ui/MainNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import StateIndicator from '../../components/ui/StateIndicator';
import Icon from '../../components/AppIcon';
import { getAllTasks } from '../../services/taskService';
import { getAllStates } from '../../services/stateService';
import { transformTaskToUI } from '../../services/types/api';
import { Task } from './types';
import { TableRowSkeleton } from '../../components/ui/SkeletonLoader';

const TaskIndexPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 10;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [stateOptions, setStateOptions] = useState<Array<{ value: string; label: string }>>([
    { value: '', label: 'Todos los estados' }
  ]);

  // Fetch states for the filter dropdown
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await getAllStates(1);
        if (response.statusResponse && response.data) {
          const states = response.data.map((state: any) => ({
            value: state.Id.toString(),
            label: state.Name,
            id: state.Id
          }));
          setStateOptions([{ value: '', label: 'Todos los estados' }, ...states]);
        }
      } catch (err) {
        console.error('Error loading states:', err);
      }
    };

    fetchStates();
  }, []);

  // Fetch tasks from API
  useEffect(() => {
    const fetchTasks = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await getAllTasks(1);
        
        if (response.statusResponse && response.data) {
          // Ensure response.data is an array before transforming
          if (Array.isArray(response.data)) {
            const transformedTasks = response.data.map(transformTaskToUI);
            setTasks(transformedTasks);
          } else {
            console.error('API response data is not an array:', response.data);
            setError('Formato de respuesta inválido de la API');
          }
        } else {
          setError(response.error || 'Error al cargar las tareas');
        }
      } catch (err: any) {
        setError(err.message || 'Error desconocido al cargar las tareas');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Filter by title
      const matchesTitle = task.title.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filter by state ID instead of state name
      const matchesState = !stateFilter || task.stateId.toString() === stateFilter;
      
      // Filter by date range
      let matchesDate = true;
      if (startDate || endDate) {
        const taskDate = task.dueDate.getTime();
        const start = startDate ? new Date(startDate).getTime() : 0;
        const end = endDate ? new Date(endDate).getTime() : Infinity;
        matchesDate = taskDate >= start && taskDate <= end;
      }
      
      return matchesTitle && matchesState && matchesDate;
    });
  }, [tasks, searchQuery, stateFilter, startDate, endDate]);

  const paginatedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTasks.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTasks, currentPage]);

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);

  const handleViewDetails = (taskId: string) => {
    navigate(`/task-details?id=${taskId}`);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setStateFilter('');
    setStartDate('');
    setEndDate('');
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || stateFilter || startDate || endDate;

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Listado de Tareas - Task Manager Pro</title>
        </Helmet>
        <div className="min-h-screen bg-background">
          <MainNavigation />
          <main className="pt-[60px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Breadcrumb Skeleton */}
              <div className="mb-6 h-6 w-48 bg-muted animate-pulse rounded" />

              {/* Header Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="space-y-2">
                  <div className="h-9 w-64 bg-muted animate-pulse rounded" />
                  <div className="h-5 w-80 bg-muted animate-pulse rounded" />
                </div>
                <div className="h-10 w-40 bg-muted animate-pulse rounded" />
              </div>

              {/* Filter Section Skeleton */}
              <div className="bg-card border border-border rounded-lg p-6 mb-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-7 w-48 bg-muted animate-pulse rounded" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-5 w-32 bg-muted animate-pulse rounded" />
                      <div className="h-10 w-full bg-muted animate-pulse rounded" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Table Skeleton */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-6 py-3 text-left">
                          <div className="h-4 w-16 bg-muted-foreground/20 animate-pulse rounded" />
                        </th>
                        <th className="px-6 py-3 text-left">
                          <div className="h-4 w-16 bg-muted-foreground/20 animate-pulse rounded" />
                        </th>
                        <th className="px-6 py-3 text-left">
                          <div className="h-4 w-32 bg-muted-foreground/20 animate-pulse rounded" />
                        </th>
                        <th className="px-6 py-3 text-left">
                          <div className="h-4 w-32 bg-muted-foreground/20 animate-pulse rounded" />
                        </th>
                        <th className="px-6 py-3 text-right">
                          <div className="h-4 w-16 bg-muted-foreground/20 animate-pulse rounded ml-auto" />
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {Array.from({ length: 10 }).map((_, index) => (
                        <TableRowSkeleton key={index} columns={5} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination Skeleton */}
              <div className="mt-6 flex items-center justify-between">
                <div className="h-5 w-48 bg-muted animate-pulse rounded" />
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 bg-muted animate-pulse rounded" />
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

  if (error) {
    return (
      <>
        <Helmet>
          <title>Listado de Tareas - Task Manager Pro</title>
        </Helmet>
        <div className="min-h-screen bg-background">
          <MainNavigation />
          <main className="pt-[60px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Icon name="AlertCircle" size={24} className="text-destructive" />
                  <h3 className="text-lg font-semibold text-destructive">Error al cargar las tareas</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{error}</p>
                <Button
                  variant="outline"
                  onClick={() => window.location.reload()}
                >
                  Reintentar
                </Button>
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
        <title>Listado de Tareas - Task Manager Pro</title>
        <meta
          name="description"
          content="Visualiza y gestiona todas tus tareas en un solo lugar"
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
                  { label: 'Listado de Tareas', path: '/task-index' }
                ]}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Listado de Tareas
                </h1>
                <p className="text-muted-foreground">
                  Visualiza y gestiona todas tus tareas
                </p>
              </div>

              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={() => navigate('/create-task')}
              >
                Nueva Tarea
              </Button>
            </div>

            {/* Enhanced Filter Section */}
            <div className="bg-card border border-border rounded-lg p-6 mb-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">
                  Filtros de Búsqueda
                </h2>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    iconPosition="left"
                    onClick={handleClearFilters}
                  >
                    Limpiar Filtros
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Title Search */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Buscar por título
                  </label>
                  <Input
                    type="search"
                    placeholder="Título de la tarea..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>

                {/* State Filter */}
                <div>
                  <Select
                    label="Estado"
                    options={stateOptions}
                    value={stateFilter}
                    onChange={(value) => {
                      setStateFilter(value as string);
                      setCurrentPage(1);
                    }}
                    placeholder="Seleccionar estado"
                    clearable
                  />
                </div>

                {/* Start Date Filter */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Fecha desde
                  </label>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>

                {/* End Date Filter */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Fecha hasta
                  </label>
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>
              </div>

              {/* Filter Summary */}
              {hasActiveFilters && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Mostrando <span className="font-semibold text-foreground">{filteredTasks.length}</span> tarea{filteredTasks.length !== 1 ? 's' : ''} de{' '}
                    <span className="font-semibold text-foreground">{tasks.length}</span> total
                  </p>
                </div>
              )}
            </div>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Título
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Estado
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Fecha de Vencimiento
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Fecha de Creación
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {paginatedTasks.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center justify-center">
                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                              <Icon name="Search" size={24} className="text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-2">
                              No se encontraron tareas
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {searchQuery || stateFilter || startDate || endDate
                                ? 'Intenta con otros términos de búsqueda' :'Comienza creando tu primera tarea'}
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      paginatedTasks.map((task) => (
                        <tr
                          key={task.id}
                          className="hover:bg-muted/50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="text-sm font-medium text-foreground">
                                {task.title}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <StateIndicator state={task.stateName || task.state} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                            {formatDate(task.dueDate)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                            {formatDate(task.createdAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                            <Button
                              variant="outline"
                              size="sm"
                              iconName="Eye"
                              iconPosition="left"
                              onClick={() => handleViewDetails(task.id)}
                            >
                              Detalles
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Mostrando {((currentPage - 1) * itemsPerPage) + 1} a{' '}
                  {Math.min(currentPage * itemsPerPage, filteredTasks.length)} de{' '}
                  {filteredTasks.length} tareas
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="ChevronLeft"
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  />
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                          currentPage === page
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-muted'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    iconName="ChevronRight"
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default TaskIndexPage;