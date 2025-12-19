import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

interface TaskFormActionsProps {
  onSubmit: () => void;
  loading: boolean;
  disabled: boolean;
}

const TaskFormActions = ({ onSubmit, loading, disabled }: TaskFormActionsProps) => {
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate('/task-details');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
      <Button
        variant="default"
        onClick={onSubmit}
        loading={loading}
        disabled={disabled}
        iconName="CheckCircle"
        iconPosition="left"
        className="flex-1 sm:flex-none sm:min-w-[200px]"
      >
        Crear Tarea
      </Button>
      
      <Button
        variant="outline"
        onClick={handleCancel}
        disabled={loading}
        iconName="X"
        iconPosition="left"
        className="flex-1 sm:flex-none"
      >
        Cancelar
      </Button>
    </div>
  );
};

export default TaskFormActions;