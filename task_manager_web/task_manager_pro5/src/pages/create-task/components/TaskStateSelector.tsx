
import Select from '../../../components/ui/Select';

import type { State } from '../types';

interface TaskStateSelectorProps {
  value: string;
  states: State[];
  onChange: (value: string) => void;
}

const TaskStateSelector = ({ value, states, onChange }: TaskStateSelectorProps) => {
  const stateOptions = states.map(state => ({
    value: state.value,
    label: state.name
  }));

  return (
    <div>
      <Select
        label="Estado"
        value={value}
        onChange={(val) => onChange(val as string)}
        options={stateOptions}
        placeholder="Seleccionar estado"
        required
      />
    </div>
  );
};

export default TaskStateSelector;