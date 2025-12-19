import { useState, useEffect } from 'react';
import { StateModalProps, StateFormData } from '../types';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const StateModal = ({ isOpen, onClose, onSubmit, initialData, mode }: StateModalProps) => {
  const [formData, setFormData] = useState<StateFormData>({
    name: '',
    description: '',
    color: '#2563EB'
  });

  const [errors, setErrors] = useState<Partial<StateFormData>>({});

  const predefinedColors = [
    { value: '#2563EB', label: 'Azul' },
    { value: '#10B981', label: 'Verde' },
    { value: '#F59E0B', label: 'Amarillo' },
    { value: '#EF4444', label: 'Rojo' },
    { value: '#8B5CF6', label: 'Púrpura' },
    { value: '#EC4899', label: 'Rosa' },
    { value: '#64748B', label: 'Gris' },
    { value: '#06B6D4', label: 'Cian' }
  ];

  useEffect(() => {
    if (initialData && mode === 'edit') {
      setFormData({
        name: initialData.name,
        description: initialData.description,
        color: initialData.color
      });
    } else {
      setFormData({
        name: '',
        description: '',
        color: '#2563EB'
      });
    }
    setErrors({});
  }, [initialData, mode, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Partial<StateFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del estado es obligatorio';
    } else if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      onClose();
    }
  };

  const handleChange = (field: keyof StateFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">
            {mode === 'create' ? 'Crear Nuevo Estado' : 'Editar Estado'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-muted transition-smooth"
            aria-label="Cerrar modal"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Nombre del Estado"
            type="text"
            placeholder="Ej: En Progreso, Completado"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
            required
          />

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Color del Estado
            </label>
            <div className="grid grid-cols-4 gap-2">
              {predefinedColors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => handleChange('color', color.value)}
                  className={`
                    h-12 rounded-md transition-smooth hover-lift
                    ${formData.color === color.value ? 'ring-2 ring-ring ring-offset-2' : ''}
                  `}
                  style={{ backgroundColor: color.value }}
                  title={color.label}
                  aria-label={`Seleccionar color ${color.label}`}
                >
                  {formData.color === color.value && (
                    <Icon name="Check" size={20} color="white" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
            >
              {mode === 'create' ? 'Crear Estado' : 'Guardar Cambios'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StateModal;