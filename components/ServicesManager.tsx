'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Edit2, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';

function ServicesManager() {
  const { servicios, agregarServicio, actualizarServicio, eliminarServicio } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    duracion: 30,
    precio: 0,
    descripcion: '',
  });

  const generateId = () => crypto.randomUUID();

  const handleAddService = () => {
    if (!formData.nombre || formData.precio <= 0) {
      toast.error('Por favor completa todos los campos correctamente');
      return;
    }

    const nuevoServicio = {
      id: generateId(),
      ...formData,
    };

    agregarServicio(nuevoServicio);
    toast.success('Servicio agregado');
    resetForm();
  };

  const handleEditService = (servicioId: string) => {
    const servicio = servicios.find((s) => s.id === servicioId);
    if (servicio) {
      setFormData({
        nombre: servicio.nombre,
        duracion: servicio.duracion,
        precio: servicio.precio,
        descripcion: servicio.descripcion,
      });
      setEditingId(servicioId);
      setShowForm(true);
    }
  };

  const handleUpdateService = () => {
    if (!formData.nombre || formData.precio <= 0) {
      toast.error('Por favor completa todos los campos correctamente');
      return;
    }

    if (editingId) {
      actualizarServicio(editingId, formData);
      toast.success('Servicio actualizado');
      resetForm();
    }
  };

  const handleDeleteService = (id: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar este servicio?')) {
      eliminarServicio(id);
      toast.success('Servicio eliminado');
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      duracion: 30,
      precio: 0,
      descripcion: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Botón para agregar */}
      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <Plus className="w-4 h-4" />
          Nuevo Servicio
        </Button>
      )}

      {/* Formulario */}
      {showForm && (
        <Card className="bg-muted/50 border-border">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre del Servicio</Label>
                <Input
                  id="nombre"
                  placeholder="Ej: Corte Clásico"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="bg-card border-border"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duracion">Duración (minutos)</Label>
                  <Input
                    id="duracion"
                    type="number"
                    min="15"
                    step="15"
                    value={formData.duracion}
                    onChange={(e) => setFormData({ ...formData, duracion: parseInt(e.target.value) })}
                    className="bg-card border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="precio">Precio (COP)</Label>
                  <Input
                    id="precio"
                    type="number"
                    min="0"
                    step="1000"
                    value={formData.precio}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        precio: Number(e.target.value),
                      })
                    }
                    className="bg-card border-border"
                    placeholder="Ej: 25000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <textarea
                  id="descripcion"
                  placeholder="Describe brevemente el servicio"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full p-2 bg-card border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={editingId ? handleUpdateService : handleAddService}
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  {editingId ? 'Actualizar' : 'Agregar'}
                </Button>
                <Button
                  onClick={resetForm}
                  variant="outline"
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de servicios */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {servicios.map((servicio) => (
          <Card key={servicio.id} className="bg-card border-border hover:border-accent transition-colors">
            <CardContent className="pt-6">
              <h3 className="font-bold text-foreground mb-2">{servicio.nombre}</h3>
              <p className="text-sm text-muted-foreground mb-3">{servicio.descripcion}</p>

              <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                <div className="bg-muted/50 p-2 rounded">
                  <p className="text-muted-foreground text-xs">Duración</p>
                  <p className="font-semibold text-foreground">{servicio.duracion} min</p>
                </div>
                <div className="bg-muted/50 p-2 rounded">
                  <p className="text-muted-foreground text-xs">Precio</p>
                  <p className="font-semibold text-foreground">${servicio.precio.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEditService(servicio.id)}
                  className="flex-1 gap-1"
                >
                  <Edit2 className="w-3 h-3" />
                  Editar
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDeleteService(servicio.id)}
                  className="flex-1 gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {servicios.length === 0 && !showForm && (
        <div className="text-center py-8 text-muted-foreground">
          No hay servicios registrados aún
        </div>
      )}
    </div>
  );
}

export default ServicesManager