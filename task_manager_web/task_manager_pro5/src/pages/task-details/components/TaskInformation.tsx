import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import type { Task, TaskFormData } from '../types';

interface TaskInformationProps {
  task: Task;
  isEditing: boolean;
  formData: TaskFormData;
  onFormChange: (field: keyof TaskFormData, value: string | string[]) => void;
  availableStates?: Array<{ value: string; label: string }>;
}

const TaskInformation = ({ 
  task, 
  isEditing, 
  formData, 
  onFormChange,
  availableStates = []
}: TaskInformationProps) => {
  const stateOptions = availableStates.length > 0 
    ? availableStates 
    : [
        { value: 'pending', label: 'Pendiente' },
        { value: 'in-progress', label: 'En Progreso' },
        { value: 'in-review', label: 'En Revisión' },
        { value: 'completed', label: 'Completado' },
        { value: 'blocked', label: 'Bloqueado' }
      ];

  const formatDate = (date: Date) => {
    return format(date, "dd/MM/yyyy 'a las' HH:mm", { locale: es });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="FileText" size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Información de la Tarea</h2>
      </div>

      <div className="space-y-6">
        <div>
          {isEditing ? (
            <Input
              label="Título de la Tarea"
              type="text"
              value={formData.title}
              onChange={(e) => onFormChange('title', e.target.value)}
              placeholder="Ingrese el título de la tarea"
              required
            />
          ) : (
            <>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Título de la Tarea
              </label>
              <p className="text-base font-medium text-foreground">{task.title}</p>
            </>
          )}
        </div>

        <div>
          {isEditing ? (
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Descripción <span className="text-error">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => onFormChange('description', e.target.value)}
                placeholder="Ingrese la descripción de la tarea"
                rows={6}
                required
                className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none"
              />
            </div>
          ) : (
            <>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Descripción
              </label>
              <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                {task.description}
              </p>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Fecha de Creación
            </label>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
              <span>{formatDate(task.createdAt)}</span>
            </div>
          </div>

          <div>
            {isEditing ? (
              <Input
                label="Fecha de Vencimiento"
                type="date"
                value={formData.dueDate}
                onChange={(e) => onFormChange('dueDate', e.target.value)}
                required
              />
            ) : (
              <>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Fecha de Vencimiento
                </label>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span>{formatDate(task.dueDate)}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div>
          {isEditing ? (
            <Select
              label="Estado de la Tarea"
              options={stateOptions}
              value={formData.state}
              onChange={(value) => onFormChange('state', value as string)}
              required
            />
          ) : (
            <>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Estado de la Tarea
              </label>
              <div className="flex items-center gap-2">
                <Icon name="Activity" size={16} className="text-muted-foreground" />
                <span className="text-sm text-foreground">
                  {task.stateName || stateOptions.find((opt) => opt.value === task.state)?.label}
                </span>
              </div>
            </>
          )}
        </div>

        {task.assignedTo && (
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Asignado a
            </label>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="User" size={16} className="text-muted-foreground" />
              <span>{task.assignedTo}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskInformation;