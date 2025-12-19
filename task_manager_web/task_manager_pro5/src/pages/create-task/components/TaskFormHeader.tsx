import BreadcrumbNavigation from '../../../components/ui/BreadcrumbNavigation';

interface TaskFormHeaderProps {
  className?: string;
}

const TaskFormHeader = ({ className = '' }: TaskFormHeaderProps) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <BreadcrumbNavigation items={[]} />
      <div>
        <h1 className="text-3xl font-semibold text-foreground">
          Crear Nueva Tarea
        </h1>
        <p className="mt-2 text-muted-foreground">
          Complete los detalles para crear una nueva tarea en el sistema
        </p>
      </div>
    </div>
  );
};

export default TaskFormHeader;