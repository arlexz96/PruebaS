import { useNavigate } from 'react-router-dom';
import Button from './Button';

interface TaskActionButtonProps {
  variant?: 'floating' | 'inline';
  className?: string;
}

const TaskActionButton = ({ variant = 'inline', className = '' }: TaskActionButtonProps) => {
  const navigate = useNavigate();

  const handleCreateTask = () => {
    navigate('/create-task');
  };

  if (variant === 'floating') {
    return (
      <button
        onClick={handleCreateTask}
        className={`
          fixed bottom-6 right-6 z-50
          w-14 h-14 rounded-full
          bg-primary text-primary-foreground
          shadow-lg hover:shadow-xl
          flex items-center justify-center
          transition-smooth hover-lift
          ${className}
        `}
        aria-label="Crear nueva tarea"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    );
  }

  return (
    <Button
      variant="default"
      iconName="Plus"
      iconPosition="left"
      onClick={handleCreateTask}
      className={className}
    >
      Crear Tarea
    </Button>
  );
};

export default TaskActionButton;