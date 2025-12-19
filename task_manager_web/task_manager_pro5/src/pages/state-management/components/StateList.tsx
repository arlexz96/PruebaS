import { StateListProps } from '../types';
import StateCard from './StateCard';

const StateList = ({
  states,
  onEdit,
  onDelete,
  onToggleActive,
  selectedIds,
  onSelectState
}: StateListProps) => {
  if (states.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-12 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted-foreground"
          >
            <path d="M3 3h18v18H3z" />
            <path d="M9 9h6v6H9z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No hay estados disponibles
        </h3>
        <p className="text-sm text-muted-foreground">
          Comienza creando tu primer estado para organizar tus tareas
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {states.map((state) => (
        <StateCard
          key={state.id}
          state={state}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
          isSelected={selectedIds.includes(state.id)}
          onSelect={onSelectState}
        />
      ))}
    </div>
  );
};

export default StateList;