import type { TaskFormState, State } from '../types';
import TaskTitleInput from './TaskTitleInput';
import TaskDescriptionInput from './TaskDescriptionInput';
import TaskDueDateInput from './TaskDueDateInput';
import TaskStateSelector from './TaskStateSelector';
import TaskFormActions from './TaskFormActions';

interface TaskFormCardProps {
  formState: TaskFormState;
  availableStates: State[];
  onInputChange: (field: keyof TaskFormState, value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

const TaskFormCard = ({
  formState,
  availableStates,
  onInputChange,
  onSubmit,
  onCancel,
  isSubmitting
}: TaskFormCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      <TaskTitleInput
        value={formState.title}
        onChange={(value) => onInputChange('title', value)}
        error=""
      />

      <TaskDescriptionInput
        value={formState.description}
        onChange={(value) => onInputChange('description', value)}
        error=""
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TaskDueDateInput
          value={formState.dueDate}
          onChange={(value) => onInputChange('dueDate', value)}
          error=""
        />

        <TaskStateSelector
          value={formState.state}
          states={availableStates}
          onChange={(value) => onInputChange('state', value)}
        />
      </div>

      <TaskFormActions
        onSubmit={onSubmit}
        onCancel={onCancel}
        isSubmitting={isSubmitting}
        loading={isSubmitting}
        disabled={isSubmitting}
      />
    </div>
  );
};

export default TaskFormCard;