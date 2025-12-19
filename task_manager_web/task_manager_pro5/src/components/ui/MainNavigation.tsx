import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

interface NavigationItem {
  label: string;
  path: string;
  icon: string;
  tooltip?: string;
}

interface MainNavigationProps {
  className?: string;
}

const MainNavigation = ({ className = '' }: MainNavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems: NavigationItem[] = [
    {
      label: 'Tareas',
      path: '/task-details',
      icon: 'CheckSquare',
      tooltip: 'Gestionar tareas y detalles'
    },
    {
      label: 'Estados',
      path: '/state-management',
      icon: 'Settings',
      tooltip: 'Configurar estados de tareas'
    }
  ];

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const isActiveRoute = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[1000] bg-card border-b border-border ${className}`}>
        <nav className="h-[60px] px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 hover-lift" onClick={closeMobileMenu}>
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Icon name="CheckSquare" size={20} color="var(--color-primary-foreground)" />
              </div>
              <span className="text-lg font-semibold text-foreground hidden sm:inline">
                Task Manager Pro
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    relative px-4 py-2 rounded-sm text-sm font-medium transition-smooth
                    flex items-center gap-2
                    ${isActiveRoute(item.path)
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                  title={item.tooltip}
                >
                  <Icon name={item.icon} size={18} />
                  <span>{item.label}</span>
                  {isActiveRoute(item.path) && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </Link>
              ))}
            </div>
          </div>

          <button
            onClick={handleMobileMenuToggle}
            className="md:hidden p-2 rounded-md hover:bg-muted transition-smooth"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </nav>
      </header>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-[1100] bg-black/50 md:hidden animate-fade-in"
          onClick={closeMobileMenu}
        />
      )}

      <div
        className={`
          fixed top-[60px] left-0 bottom-0 w-64 z-[1100] bg-card border-r border-border
          md:hidden transform transition-transform duration-300 ease-smooth
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <nav className="p-4 flex flex-col gap-2">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={closeMobileMenu}
              className={`
                px-4 py-3 rounded-md text-sm font-medium transition-smooth
                flex items-center gap-3
                ${isActiveRoute(item.path)
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default MainNavigation;