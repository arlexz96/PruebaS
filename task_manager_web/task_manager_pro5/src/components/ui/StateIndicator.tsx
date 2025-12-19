import Icon from '../AppIcon';

interface StateIndicatorProps {
  state: string;
  variant?: 'default' | 'compact' | 'badge';
  showIcon?: boolean;
  className?: string;
}

const StateIndicator = ({
  state,
  variant = 'default',
  showIcon = true,
  className = ''
}: StateIndicatorProps) => {
  // Map state names to their visual configuration
  const getStateConfig = (stateName: string) => {
    const normalizedState = stateName.toLowerCase().trim();
    
    // Define color schemes based on common state patterns
    const statePatterns: Record<string, { label: string; color: string; bgColor: string; icon: string }> = {
      // Pendiente/Pending states
      'pendiente': {
        label: stateName,
        color: 'text-warning',
        bgColor: 'bg-warning/10',
        icon: 'Clock'
      },
      'pending': {
        label: stateName,
        color: 'text-warning',
        bgColor: 'bg-warning/10',
        icon: 'Clock'
      },
      // En Progreso/In Progress states
      'en progreso': {
        label: stateName,
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        icon: 'PlayCircle'
      },
      'in-progress': {
        label: stateName,
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        icon: 'PlayCircle'
      },
      'en proceso': {
        label: stateName,
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        icon: 'PlayCircle'
      },
      // Completada/Completed states
      'completada': {
        label: stateName,
        color: 'text-success',
        bgColor: 'bg-success/10',
        icon: 'CheckCircle'
      },
      'completado': {
        label: stateName,
        color: 'text-success',
        bgColor: 'bg-success/10',
        icon: 'CheckCircle'
      },
      'completed': {
        label: stateName,
        color: 'text-success',
        bgColor: 'bg-success/10',
        icon: 'CheckCircle'
      },
      'finalizada': {
        label: stateName,
        color: 'text-success',
        bgColor: 'bg-success/10',
        icon: 'CheckCircle'
      },
      // Bloqueada/Blocked states
      'bloqueada': {
        label: stateName,
        color: 'text-error',
        bgColor: 'bg-error/10',
        icon: 'AlertCircle'
      },
      'bloqueado': {
        label: stateName,
        color: 'text-error',
        bgColor: 'bg-error/10',
        icon: 'AlertCircle'
      },
      'blocked': {
        label: stateName,
        color: 'text-error',
        bgColor: 'bg-error/10',
        icon: 'AlertCircle'
      },
      // En Revisión/Review states
      'en revisión': {
        label: stateName,
        color: 'text-secondary',
        bgColor: 'bg-secondary/10',
        icon: 'Eye'
      },
      'en revision': {
        label: stateName,
        color: 'text-secondary',
        bgColor: 'bg-secondary/10',
        icon: 'Eye'
      },
      'review': {
        label: stateName,
        color: 'text-secondary',
        bgColor: 'bg-secondary/10',
        icon: 'Eye'
      },
      'revisión': {
        label: stateName,
        color: 'text-secondary',
        bgColor: 'bg-secondary/10',
        icon: 'Eye'
      }
    };

    // Return matched pattern or default configuration
    return statePatterns[normalizedState] || {
      label: stateName,
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      icon: 'Circle'
    };
  };

  const config = getStateConfig(state);

  if (variant === 'badge') {
    return (
      <span
        className={`
          inline-flex items-center gap-1.5
          px-2 py-1 rounded-full
          text-xs font-medium
          ${config.color} ${config.bgColor}
          ${className}
        `}
      >
        {showIcon && <Icon name={config.icon} size={12} />}
        <span>{config.label}</span>
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <div className={`w-2 h-2 rounded-full ${config.bgColor}`} />
        <span className={`text-sm font-medium ${config.color}`}>
          {config.label}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`
        inline-flex items-center gap-2
        px-3 py-2 rounded-md
        ${config.bgColor}
        ${className}
      `}
    >
      {showIcon && <Icon name={config.icon} size={18} className={config.color} />}
      <span className={`text-sm font-medium ${config.color}`}>
        {config.label}
      </span>
    </div>
  );
};

export default StateIndicator;