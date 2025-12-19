export interface TaskFormState {
  title: string;
  description: string;
  dueDate: string;
  state: string;
}

export interface State {
  id: string;
  name: string;
  value: string;
}
function TaskState(...args: any[]): any {
  // eslint-disable-next-line no-console
  console.warn('Placeholder: TaskState is not implemented yet.', args);
  return null;
}

export { TaskState };