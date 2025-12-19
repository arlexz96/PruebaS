import Input from '../../../components/ui/Input';

interface TaskDueDateInputProps {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const TaskDueDateInput = ({ value, error, onChange, disabled = false }: TaskDueDateInputProps) => {
  const today = new Date().toISOString().split('T')[0];

  return (
    <Input
      label="Fecha de Vencimiento"
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={error}
      required
      disabled={disabled}
      min={today}
      description="Seleccione la fecha límite para completar la tarea"
      className="w-full"
    />
  );
};

export default TaskDueDateInput;