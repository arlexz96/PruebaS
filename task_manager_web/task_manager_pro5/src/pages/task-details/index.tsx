import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import MainNavigation from '../../components/ui/MainNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import TaskHeader from './components/TaskHeader';
import TaskInformation from './components/TaskInformation';
import Icon from '../../components/AppIcon';
import { getTaskById, updateTask, deleteTask } from '../../services/taskService';
import { getAllStates } from '../../services/stateService';
import { transformTaskToUI, transformTaskToAPI } from '../../services/types/api';
import type { Task, TaskFormData } from './types';
import { Button } from '../../components/ui/Button';
import { DetailsHeaderSkeleton, DetailsContentSkeleton } from '../../components/ui/SkeletonLoader';


const TaskDetailsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get('id') || '1';

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [task, setTask] = useState<Task>({
    id: taskId,
    title: '',
    description: '',
    createdAt: new Date(),
    dueDate: new Date(),
    state: 'pending',
    assignedTo: '',
    priority: 'medium',
    tags: [],
    modificationHistory: []
  });

  const [formData, setFormData] = useState<TaskFormData>({
    title: task.title,
    description: task.description,
    dueDate: task.dueDate.toISOString().split('T')[0],
    state: task.state,
    priority: task.priority,
    tags: task.tags
  });

  const [availableStates, setAvailableStates] = useState<Array<{ value: string; label: string }>>([]);

  // Fetch available states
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
          setAvailableStates(states);
        }
      } catch (err) {
        console.error('Error loading states:', err);
      }
    };

    fetchStates();
  }, []);

  // Fetch task data
  useEffect(() => {
    const fetchTask = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getTaskById(parseInt(taskId), 1);
        
        if (response.statusResponse && response.data && response.data.length > 0) {
          const transformedTask = transformTaskToUI(response.data[0]);
          setTask(transformedTask);
          setFormData({
            title: transformedTask.title,
            description: transformedTask.description,
            dueDate: transformedTask.dueDate.toISOString().split('T')[0],
            state: transformedTask.state,
            priority: transformedTask.priority,
            tags: transformedTask.tags
          });
        } else {
          setError('No se encontró la tarea');
        }
      } catch (err: any) {
        setError(err.message || 'Error al cargar la tarea');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTask();
    window.scrollTo(0, 0);
  }, [taskId]);

  const handleEditToggle = () => {
    if (isEditing) {
      setFormData({
        title: task.title,
        description: task.description,
        dueDate: task.dueDate.toISOString().split('T')[0],
        state: task.state,
        priority: task.priority,
        tags: task.tags
      });
    }
    setIsEditing(!isEditing);
  };

  const handleFormChange = (field: keyof TaskFormData, value: string | string[]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.description.trim() || !formData.dueDate) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      // Find the state ID based on the selected state name
      const selectedState = availableStates.find(s => s.value === formData.state);
      const stateId = selectedState?.id || task.stateId || 1;

      const updateData = transformTaskToAPI({
        id: task.id,
        title: formData.title,
        description: formData.description,
        dueDate: formData.dueDate,
        stateId: stateId,
        createdAt: task.createdAt,
        updatedAt: new Date()
      });

      const response = await updateTask(updateData);

      if (response.statusResponse) {
        // Refetch the updated task
        const updatedResponse = await getTaskById(parseInt(taskId), 1);
        if (updatedResponse.statusResponse && updatedResponse.data && updatedResponse.data.length > 0) {
          const transformedTask = transformTaskToUI(updatedResponse.data[0]);
          setTask(transformedTask);
        }

        setIsEditing(false);
        setShowSuccessMessage(true);

        setTimeout(() => {
          setShowSuccessMessage(false);
        }, 3000);
      } else {
        setError(response.error || 'Error al actualizar la tarea');
      }
    } catch (err: any) {
      setError(err.message || 'Error al actualizar la tarea');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await deleteTask(parseInt(taskId));
      
      if (response.statusResponse) {
        navigate('/task-index');
      } else {
        setError(response.error || 'Error al eliminar la tarea');
      }
    } catch (err: any) {
      setError(err.message || 'Error al eliminar la tarea');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <MainNavigation />
        <main className="pt-[60px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb Skeleton */}
            <div className="mb-6 h-6 w-64 bg-muted animate-pulse rounded" />

            {/* Header Skeleton */}
            <DetailsHeaderSkeleton />

            {/* Content Skeleton */}
            <DetailsContentSkeleton />

            {/* Modification History Skeleton */}
            <div className="mt-6 bg-card border border-border rounded-lg p-6">
              <div className="h-6 w-48 bg-muted animate-pulse rounded mb-4" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-start gap-4 pb-3 border-b border-border last:border-0">
                    <div className="h-10 w-10 bg-muted animate-pulse rounded-full flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-full bg-muted animate-pulse rounded" />
                      <div className="h-3 w-32 bg-muted animate-pulse rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error && !task.title) {
    return (
      <div className="min-h-screen bg-background">
        <MainNavigation />
        <main className="pt-[60px]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Icon name="AlertCircle" size={24} className="text-destructive" />
                <h3 className="text-lg font-semibold text-destructive">Error al cargar la tarea</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{error}</p>
              <Button
                variant="outline"
                onClick={() => navigate('/task-index')}
              >
                Volver al listado
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MainNavigation />

      <main className="pt-[60px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbNavigation
            className="mb-6"
            items={[
              { label: 'Dashboard', href: '/task-index' },
              { label: 'Detalles de Tarea', href: `/task-details?id=${taskId}` }
            ]}
          />

          {error && (
            <div className="mb-6 bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-center gap-3">
              <Icon name="AlertCircle" size={20} className="text-destructive" />
              <p className="text-sm font-medium text-destructive">{error}</p>
            </div>
          )}

          <TaskHeader
            task={task}
            isEditing={isEditing}
            onEditToggle={handleEditToggle}
            onDelete={handleDelete}
            onSave={handleSave}
            isSaving={isSaving}
          />

          {showSuccessMessage && (
            <div className="mb-6 bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3 animate-fade-in">
              <Icon name="CheckCircle" size={20} className="text-success" />
              <p className="text-sm font-medium text-success">
                Los cambios se han guardado correctamente
              </p>
            </div>
          )}

          <TaskInformation
            task={task}
            isEditing={isEditing}
            formData={formData}
            onFormChange={handleFormChange}
            availableStates={availableStates}
          />
        </div>
      </main>
    </div>
  );
};

export default TaskDetailsPage;