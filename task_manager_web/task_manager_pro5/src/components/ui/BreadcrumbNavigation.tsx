import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

interface BreadcrumbItem {
  label: string;
  path?: string;
  href?: string;
}

interface BreadcrumbNavigationProps {
  items?: BreadcrumbItem[];
  className?: string;
}

const BreadcrumbNavigation = ({ items, className = '' }: BreadcrumbNavigationProps) => {
  const location = useLocation();

  const routeLabels: Record<string, string> = {
    '/task-details': 'Detalles de Tarea',
    '/create-task': 'Crear Tarea',
    '/state-management': 'Gestión de Estados'
  };

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    if (items) {
      // Normalize items to use 'path' consistently
      return items.map(item => ({
        ...item,
        path: item.path || item.href || '/'
      }));
    }

    // Safe access to location.pathname with fallback
    const pathname = location?.pathname || '/';
    const pathSegments = pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Inicio', path: '/' }
    ];

    let currentPath = '';
    pathSegments.forEach((segment) => {
      currentPath += `/${segment}`;
      const label = routeLabels[currentPath] || segment.charAt(0).toUpperCase() + segment.slice(1);
      breadcrumbs.push({ label, path: currentPath });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-2 text-sm ${className}`}
    >
      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;
        const isFirst = index === 0;
        const itemPath = item.path || '/';

        return (
          <div key={itemPath} className="flex items-center gap-2">
            {!isFirst && (
              <Icon
                name="ChevronRight"
                size={16}
                className="text-muted-foreground"
              />
            )}
            {isLast ? (
              <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">
                {item.label}
              </span>
            ) : (
              <Link
                to={itemPath}
                className="text-muted-foreground hover:text-foreground transition-smooth truncate max-w-[150px] sm:max-w-none"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default BreadcrumbNavigation;