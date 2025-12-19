import { TaskState } from '../types';
import Icon from '../../../components/AppIcon';

interface StateStatsProps {
  states: TaskState[];
}

const StateStats = ({ states }: StateStatsProps) => {
  const totalStates = states.length;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 transition-smooth hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="Layers" size={24} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total de Estados</p>
            <p className="text-3xl font-bold text-primary">{totalStates}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StateStats;