import Input from '../../../components/ui/Input';

interface TaskTitleInputProps {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const TaskTitleInput = ({ value, error, onChange, disabled = false }: TaskTitleInputProps) => {
  return (
    <Input
      label="Título de la Tarea"
      type="text"
      placeholder="Ej: Implementar sistema de autenticación"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={error}
      required
      disabled={disabled}
      description="Proporcione un título claro y descriptivo para la tarea"
      maxLength={100}
      className="w-full"
    />
  );
};

export default TaskTitleInput;