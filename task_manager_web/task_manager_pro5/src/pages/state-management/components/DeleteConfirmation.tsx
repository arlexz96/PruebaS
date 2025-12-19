import { DeleteConfirmationProps } from '../types';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmation = ({
  isOpen,
  onClose,
  onConfirm,
  stateName,
  usageCount
}: DeleteConfirmationProps) => {
  if (!isOpen) return null;

  const canDelete = usageCount === 0;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${canDelete ? 'bg-error/10' : 'bg-warning/10'}`}>
              <Icon
                name={canDelete ? 'AlertTriangle' : 'AlertCircle'}
                size={24}
                className={canDelete ? 'text-error' : 'text-warning'}
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                {canDelete ? 'Confirmar Eliminación' : 'No se puede eliminar'}
              </h3>
              <p className="text-sm text-muted-foreground">
                Estado: {stateName}
              </p>
            </div>
          </div>

          {canDelete ? (
            <div className="space-y-3">
              <p className="text-sm text-foreground">
                ¿Estás seguro de que deseas eliminar este estado? Esta acción no se puede deshacer.
              </p>
              <div className="bg-muted rounded-md p-3">
                <p className="text-xs text-muted-foreground">
                  Este estado no está siendo utilizado por ninguna tarea y puede ser eliminado de forma segura.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-foreground">
                Este estado está siendo utilizado por <span className="font-semibold text-warning">{usageCount}</span> {usageCount === 1 ? 'tarea' : 'tareas'} y no puede ser eliminado.
              </p>
              <div className="bg-warning/10 border border-warning/20 rounded-md p-3">
                <p className="text-xs text-warning-foreground">
                  Para eliminar este estado, primero debes reasignar todas las tareas que lo utilizan a otro estado.
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              {canDelete ? 'Cancelar' : 'Entendido'}
            </Button>
            {canDelete && (
              <Button
                variant="destructive"
                onClick={onConfirm}
                fullWidth
              >
                Eliminar Estado
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;