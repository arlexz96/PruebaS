import { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

import type { Task } from '../types';

interface TaskHeaderProps {
  task: Task;
  isEditing: boolean;
  onEditToggle: () => void;
  onDelete: () => void;
  onSave: () => void;
  isSaving: boolean;
}

const TaskHeader = ({ task, isEditing, onEditToggle, onDelete, onSave, isSaving }: TaskHeaderProps) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    setShowDeleteConfirm(false);
    onDelete();
  };

  return (
    <>
      <div className="bg-card rounded-lg border border-border p-6 mb-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="FileText" size={24} className="text-primary" />
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-foreground mb-2 break-words">
                {task.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Icon name="Hash" size={16} />
                  <span>ID: {task.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Calendar" size={16} />
                  <span>
                    Creado: {new Intl.DateTimeFormat('es-ES', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    }).format(task.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="X"
                  iconPosition="left"
                  onClick={onEditToggle}
                >
                  Cancelar
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  iconName="Save"
                  iconPosition="left"
                  onClick={onSave}
                  disabled={isSaving}
                >
                  {isSaving ? 'Guardando...' : 'Guardar'}
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Edit2"
                  iconPosition="left"
                  onClick={onEditToggle}
                >
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  iconName="Trash2"
                  iconPosition="left"
                  onClick={handleDeleteClick}
                >
                  Eliminar
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
          <div className="bg-card rounded-lg shadow-xl w-full max-w-md">
            <div className="px-6 py-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Confirmar Eliminación</h3>
            </div>
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-4">
                ¿Estás seguro de que deseas eliminar esta tarea? Esta acción no se puede deshacer.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                  fullWidth
                >
                  Cancelar
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleConfirmDelete}
                  fullWidth
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskHeader;