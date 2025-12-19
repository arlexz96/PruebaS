interface TaskDescriptionInputProps {
  value: string;
  error?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const TaskDescriptionInput = ({ value, error, onChange, disabled = false }: TaskDescriptionInputProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-foreground">
        Descripción de la Tarea
        <span className="text-error ml-1">*</span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Describa los detalles, requisitos y objetivos de la tarea..."
        rows={6}
        maxLength={500}
        className={`
          w-full px-4 py-3 rounded-md
          bg-background border border-input
          text-foreground placeholder:text-muted-foreground
          focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-smooth resize-none
          ${error ? 'border-error focus:ring-error' : ''}
        `}
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Proporcione información detallada sobre la tarea
        </p>
        <span className="text-xs text-muted-foreground">
          {value.length}/500
        </span>
      </div>
      {error && (
        <p className="text-sm text-error mt-1">{error}</p>
      )}
    </div>
  );
};

export default TaskDescriptionInput;