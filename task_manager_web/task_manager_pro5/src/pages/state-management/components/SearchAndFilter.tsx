import { useState } from 'react';
import { StateFilters } from '../types';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

interface SearchAndFilterProps {
  filters: StateFilters;
  onFiltersChange: (filters: StateFilters) => void;
  onReset: () => void;
}

const SearchAndFilter = ({ filters, onFiltersChange, onReset }: SearchAndFilterProps) => {
  const [localSearch, setLocalSearch] = useState(filters.search);

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);
    onFiltersChange({ ...filters, search: value });
  };

  const hasActiveFilters = filters.search;

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Buscar estados por nombre o descripción..."
            value={localSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            iconName="X"
            iconPosition="left"
            onClick={onReset}
          >
            Limpiar
          </Button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span>Filtros activos:</span>
          {filters.search && (
            <span className="px-2 py-1 bg-primary/10 text-primary rounded-md">
              Búsqueda: "{filters.search}"
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;