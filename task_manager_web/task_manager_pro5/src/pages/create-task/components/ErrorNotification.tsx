import Icon from '../../../components/AppIcon';

interface ErrorNotificationProps {
  message: string;
  onClose: () => void;
}

const ErrorNotification = ({ message, onClose }: ErrorNotificationProps) => {
  return (
    <div className="fixed top-20 right-4 z-50 animate-fade-in">
      <div className="bg-error text-error-foreground rounded-lg shadow-lg p-4 flex items-center gap-3 min-w-[300px] max-w-md">
        <div className="flex-shrink-0">
          <Icon name="AlertCircle" size={24} />
        </div>
        <div className="flex-1">
          <p className="font-medium">Error</p>
          <p className="text-sm opacity-90">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 hover:opacity-80 transition-smooth"
          aria-label="Cerrar notificación"
        >
          <Icon name="X" size={20} />
        </button>
      </div>
    </div>
  );
};

export default ErrorNotification;