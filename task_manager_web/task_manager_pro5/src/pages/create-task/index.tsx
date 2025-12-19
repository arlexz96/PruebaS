import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import MainNavigation from '../../components/ui/MainNavigation';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import TaskFormHeader from './components/TaskFormHeader';
import TaskFormCard from './components/TaskFormCard';
import SuccessNotification from './components/SuccessNotification';
import ErrorNotification from './components/ErrorNotification';
import { createTask } from '../../services/taskService';
import { getAllStates } from '../../services/stateService';
import type { TaskFormState, State } from './types';

const CreateTaskPage = () => {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableStates, setAvailableStates] = useState<State[]>([]);

  const [formState, setFormState] = useState<TaskFormState>({
    title: '',
    description: '',
    dueDate: '',
    state: ''
  });

  // Fetch available states
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await getAllStates(1);
        if (response.statusResponse && response.data) {
          const states = response.data.map((state: any) => ({
            id: state.Id.toString(),
            name: state.Name,
            value: state.Name.toLowerCase().replace(' ', '-')
          }));
          setAvailableStates(states);
          
          // Set first state as default
          if (states.length > 0) {
            setFormState(prev => ({ ...prev, state: states[0].value }));
          }
        }
      } catch (err) {
        console.error('Error loading states:', err);
      }
    };

    fetchStates();
  }, []);

  const handleInputChange = (field: keyof TaskFormState, value: string) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const validateForm = (): boolean => {
    if (!formState.title.trim()) {
      setErrorMessage('El título es obligatorio');
      return false;
    }

    if (!formState.description.trim()) {
      setErrorMessage('La descripción es obligatoria');
      return false;
    }

    if (!formState.dueDate) {
      setErrorMessage('La fecha de vencimiento es obligatoria');
      return false;
    }

    if (!formState.state) {
      setErrorMessage('Debes seleccionar un estado');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Find the state ID based on the selected state value
      const selectedState = availableStates.find(s => s.value === formState.state);
      const stateId = selectedState?.id ? parseInt(selectedState.id) : 1;

      const taskData = {
        Title: formState.title,
        Description: formState.description,
        DueDate: new Date(formState.dueDate).toISOString(),
        StateId: stateId
      };

      const response = await createTask(taskData);

      if (response.statusResponse) {
        setShowSuccess(true);
        
        setTimeout(() => {
          navigate('/task-index');
        }, 2000);
      } else {
        setErrorMessage(response.error || 'Error al crear la tarea. Por favor, intenta de nuevo.');
      }
    } catch (error: any) {
      setErrorMessage(error.message || 'Error al crear la tarea. Por favor, intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/task-index');
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  const handleCloseError = () => {
    setErrorMessage('');
  };

  return (
    <>
      <Helmet>
        <title>Crear Nueva Tarea - Task Manager Pro</title>
        <meta
          name="description"
          content="Crea una nueva tarea y organiza tu trabajo de manera eficiente"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <MainNavigation />

        <main className="pt-[60px]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
              <BreadcrumbNavigation 
                items={[
                  { label: 'Inicio', path: '/' },
                  { label: 'Tareas', path: '/task-index' },
                  { label: 'Nueva Tarea', path: '/create-task' }
                ]}
              />
            </div>

            <TaskFormHeader />

            {showSuccess && <SuccessNotification message="Tarea creada exitosamente" onClose={handleCloseSuccess} />}
            {errorMessage && <ErrorNotification message={errorMessage} onClose={handleCloseError} />}

            <TaskFormCard
              formState={formState}
              availableStates={availableStates}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default CreateTaskPage;