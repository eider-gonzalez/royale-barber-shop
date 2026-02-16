'use client';

import { useState } from 'react';
import { useStore, Barbero, DisponibilidadSemanal, DisponibilidadDia } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit2, Trash2, Plus, X, Check } from 'lucide-react';

const DIAS_SEMANA = [
  { key: 'lunes', label: 'Lunes' },
  { key: 'martes', label: 'Martes' },
  { key: 'miercoles', label: 'Miércoles' },
  { key: 'jueves', label: 'Jueves' },
  { key: 'viernes', label: 'Viernes' },
  { key: 'sabado', label: 'Sábado' },
  { key: 'domingo', label: 'Domingo' },
] as const;

function BarberosManager() {
  const { barberos, agregarBarbero, actualizarBarbero, eliminarBarbero } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Barbero>>({
    nombre: '',
    telefono: '',
    experiencia: 0,
    disponibilidad: {
      lunes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
      martes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
      miercoles: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
      jueves: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
      viernes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
      sabado: { trabaja: true, horaInicio: '10:00', horaFin: '14:00' },
      domingo: { trabaja: false, horaInicio: '00:00', horaFin: '00:00' },
    },
  });

  const generateId = () => crypto.randomUUID();

  const handleAdd = () => {
    if (formData.nombre && formData.telefono !== undefined) {
      const newBarbero: Barbero = {
        id: generateId(),
        nombre: formData.nombre,
        telefono: formData.telefono,
        experiencia: formData.experiencia || 0,
        disponibilidad: formData.disponibilidad as DisponibilidadSemanal,
      };
      agregarBarbero(newBarbero);
      setFormData({
        nombre: '',
        telefono: '',
        experiencia: 0,
        disponibilidad: {
          lunes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          martes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          miercoles: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          jueves: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          viernes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          sabado: { trabaja: true, horaInicio: '10:00', horaFin: '14:00' },
          domingo: { trabaja: false, horaInicio: '00:00', horaFin: '00:00' },
        },
      });
      setIsAdding(false);
    }
  };

  const handleEdit = (barbero: Barbero) => {
    setEditingId(barbero.id);
    setFormData(barbero);
  };

  const handleUpdate = () => {
    if (editingId && formData.nombre && formData.telefono !== undefined) {
      actualizarBarbero(editingId, {
        nombre: formData.nombre,
        telefono: formData.telefono,
        experiencia: formData.experiencia || 0,
        disponibilidad: formData.disponibilidad as DisponibilidadSemanal,
      });
      setEditingId(null);
      setFormData({
        nombre: '',
        telefono: '',
        experiencia: 0,
        disponibilidad: {
          lunes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          martes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          miercoles: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          jueves: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          viernes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
          sabado: { trabaja: true, horaInicio: '10:00', horaFin: '14:00' },
          domingo: { trabaja: false, horaInicio: '00:00', horaFin: '00:00' },
        },
      });
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      nombre: '',
      telefono: '',
      experiencia: 0,
      disponibilidad: {
        lunes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        martes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        miercoles: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        jueves: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        viernes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        sabado: { trabaja: true, horaInicio: '10:00', horaFin: '14:00' },
        domingo: { trabaja: false, horaInicio: '00:00', horaFin: '00:00' },
      },
    });
  };

  const handleDisponibilidadChange = <
    K extends keyof DisponibilidadDia
  >(
    dia: keyof DisponibilidadSemanal,
    field: K,
    value: DisponibilidadDia[K]
  ) => {
    setFormData((prev) => {
      if (!prev.disponibilidad) return prev;

      return {
        ...prev,
        disponibilidad: {
          ...prev.disponibilidad,
          [dia]: {
            ...prev.disponibilidad[dia],
            [field]: value,
          },
        },
      };
    });
  };

  const isEditing = editingId !== null || isAdding;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Gestión de Barberos</h1>
        {!isEditing && (
          <Button onClick={() => setIsAdding(true)} size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Barbero
          </Button>
        )}
      </div>

      {isEditing && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Barbero' : 'Nuevo Barbero'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  value={formData.nombre || ''}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Nombre del barbero"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  value={formData.telefono || ''}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  placeholder="Número de teléfono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experiencia">Años de Experiencia</Label>
                <Input
                  id="experiencia"
                  type="number"
                  value={formData.experiencia || 0}
                  onChange={(e) => setFormData({ ...formData, experiencia: parseInt(e.target.value) })}
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>

            {/* Disponibilidad Semanal */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Disponibilidad Semanal</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DIAS_SEMANA.map(({ key, label }) => (
                  <Card key={key} className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="font-semibold">{label}</Label>
                        <input
                          type="checkbox"
                          checked={formData.disponibilidad?.[key]?.trabaja || false}
                          onChange={(e) =>
                            handleDisponibilidadChange(key, 'trabaja', e.target.checked)
                          }
                          className="w-4 h-4"
                        />
                      </div>

                      {formData.disponibilidad?.[key]?.trabaja && (
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <div className="flex-1">
                              <Label htmlFor={`inicio-${key}`} className="text-xs">
                                Inicio
                              </Label>
                              <Input
                                id={`inicio-${key}`}
                                type="time"
                                value={formData.disponibilidad[key]?.horaInicio || '09:00'}
                                onChange={(e) =>
                                  handleDisponibilidadChange(key, 'horaInicio', e.target.value)
                                }
                              />
                            </div>
                            <div className="flex-1">
                              <Label htmlFor={`fin-${key}`} className="text-xs">
                                Fin
                              </Label>
                              <Input
                                id={`fin-${key}`}
                                type="time"
                                value={formData.disponibilidad[key]?.horaFin || '18:00'}
                                onChange={(e) =>
                                  handleDisponibilidadChange(key, 'horaFin', e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={handleCancel}>
                <X className="w-4 h-4 mr-2" />
                Cancelar
              </Button>
              <Button onClick={editingId ? handleUpdate : handleAdd}>
                <Check className="w-4 h-4 mr-2" />
                {editingId ? 'Actualizar' : 'Crear'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lista de Barberos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {barberos.map((barbero) => (
          <Card key={barbero.id}>
            <CardHeader>
              <CardTitle>{barbero.nombre}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm text-muted-foreground">
                <p>Teléfono: {barbero.telefono}</p>
                <p>Experiencia: {barbero.experiencia} años</p>
              </div>
              <div className="text-sm">
                <p className="font-semibold mb-2">Horario semanal:</p>
                <ul className="space-y-1 text-xs">
                  {DIAS_SEMANA.map(({ key, label }) => (
                    <li key={key}>
                      {label}:{' '}
                      {barbero.disponibilidad[key].trabaja
                        ? `${barbero.disponibilidad[key].horaInicio} - ${barbero.disponibilidad[key].horaFin}`
                        : 'Cerrado'}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(barbero)}
                  className="flex-1"
                >
                  <Edit2 className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => eliminarBarbero(barbero.id)}
                  className="flex-1"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default BarberosManager