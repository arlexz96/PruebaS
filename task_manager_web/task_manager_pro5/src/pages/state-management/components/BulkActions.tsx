import { BulkActionData } from '../types';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

interface BulkActionsProps {
  selectedCount: number;
  onBulkAction: (action: BulkActionData['action']) => void;
  onClearSelection: () => void;
}

const BulkActions = ({ selectedCount, onBulkAction, onClearSelection }: BulkActionsProps) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
      <div className="bg-card border border-border rounded-lg shadow-xl p-4 flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-md">
          <Icon name="CheckSquare" size={16} className="text-primary" />
          <span className="text-sm font-medium text-primary">
            {selectedCount} {selectedCount === 1 ? 'estado seleccionado' : 'estados seleccionados'}
          </span>
        </div>

        <div className="h-6 w-px bg-border" />

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="ToggleRight"
            iconPosition="left"
            onClick={() => onBulkAction('activate')}
          >
            Activar
          </Button>

          <Button
            variant="ghost"
            size="sm"
            iconName="ToggleLeft"
            iconPosition="left"
            onClick={() => onBulkAction('deactivate')}
          >
            Desactivar
          </Button>

          <Button
            variant="ghost"
            size="sm"
            iconName="Trash2"
            iconPosition="left"
            onClick={() => onBulkAction('delete')}
          >
            Eliminar
          </Button>

          <div className="h-6 w-px bg-border" />

          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClearSelection}
            aria-label="Limpiar selección"
          />
        </div>
      </div>
    </div>
  );
};

export default BulkActions;