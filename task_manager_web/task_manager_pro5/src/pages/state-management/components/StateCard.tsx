import { StateCardProps } from '../types';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const StateCard = ({
  state,
  onEdit,
  onDelete,
  onToggleActive,
  isSelected,
  onSelect
}: StateCardProps) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 transition-smooth hover:shadow-md">
      <div className="flex items-start gap-3">
        <Checkbox
          checked={isSelected}
          onChange={() => onSelect(state.id)}
          className="mt-1"
          aria-label={`Seleccionar estado ${state.name}`}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: state.color }}
                aria-label={`Color del estado: ${state.color}`}
              />
              <h3 className="text-base font-semibold text-foreground truncate">
                {state.name}
              </h3>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(state)}
                iconName="Edit2"
                iconSize={16}
                aria-label={`Editar estado ${state.name}`}
              />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(state.id)}
                iconName="Trash2"
                iconSize={16}
                aria-label={`Eliminar estado ${state.name}`}
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Icon name="Calendar" size={14} />
              <span>Creado: {formatDate(state.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Icon name="Clock" size={14} />
              <span>Actualizado: {formatDate(state.updatedAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-6 w-32 bg-muted animate-pulse rounded" />
        <div className="h-10 w-10 bg-muted animate-pulse rounded-full" />
      </div>
      <div className="h-4 w-full bg-muted animate-pulse rounded" />
      <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
      <div className="flex items-center gap-2 pt-2">
        <div className="h-8 w-20 bg-muted animate-pulse rounded" />
        <div className="h-8 w-20 bg-muted animate-pulse rounded" />
      </div>
    </div>
  );
};

export default StateCard;