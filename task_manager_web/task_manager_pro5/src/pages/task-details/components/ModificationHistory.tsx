import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import Icon from '../../../components/AppIcon';
import type { ModificationEntry } from '../types';

interface ModificationHistoryProps {
  history: ModificationEntry[];
}

const ModificationHistory = ({ history }: ModificationHistoryProps) => {
  const formatDate = (date: Date) => {
    return format(date, "dd/MM/yyyy 'a las' HH:mm", { locale: es });
  };

  const getActionIcon = (action: string) => {
    if (action.includes('creó')) return 'Plus';
    if (action.includes('actualizó') || action.includes('cambió')) return 'Edit';
    if (action.includes('completó')) return 'CheckCircle';
    if (action.includes('eliminó')) return 'Trash2';
    return 'Activity';
  };

  const getActionColor = (action: string) => {
    if (action.includes('creó')) return 'text-success';
    if (action.includes('actualizó') || action.includes('cambió')) return 'text-primary';
    if (action.includes('completó')) return 'text-success';
    if (action.includes('eliminó')) return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="History" size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Historial de Modificaciones</h2>
      </div>

      <div className="space-y-4">
        {history.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Clock" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No hay modificaciones registradas</p>
          </div>
        ) : (
          history.map((entry, index) => (
            <div
              key={entry.id}
              className={`relative pl-8 pb-4 ${
                index !== history.length - 1 ? 'border-l-2 border-border ml-3' : ''
              }`}
            >
              <div
                className={`absolute left-0 top-0 -ml-[9px] w-5 h-5 rounded-full bg-card border-2 flex items-center justify-center ${
                  index === 0 ? 'border-primary' : 'border-border'
                }`}
              >
                <Icon
                  name={getActionIcon(entry.action)}
                  size={12}
                  className={index === 0 ? 'text-primary' : 'text-muted-foreground'}
                />
              </div>

              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{entry.user}</span>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(entry.timestamp)}
                  </span>
                </div>

                <p className={`text-sm ${getActionColor(entry.action)} mb-2`}>{entry.action}</p>

                {(entry.previousValue || entry.newValue) && (
                  <div className="flex items-center gap-2 text-xs">
                    {entry.previousValue && (
                      <span className="px-2 py-1 rounded bg-error/10 text-error line-through">
                        {entry.previousValue}
                      </span>
                    )}
                    {entry.previousValue && entry.newValue && (
                      <Icon name="ArrowRight" size={14} className="text-muted-foreground" />
                    )}
                    {entry.newValue && (
                      <span className="px-2 py-1 rounded bg-success/10 text-success">
                        {entry.newValue}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ModificationHistory;