'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
// import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Check, X, Calendar, Clock, User, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

function AppointmentsManager() {
  const { turnos, barberos, servicios, actualizarTurno, cancelarTurno } = useStore();
  const [filterEstado, setFilterEstado] = useState<'todos' | 'confirmado' | 'cancelado'>('confirmado');
  const [filterBarbero, setFilterBarbero] = useState<string>('todos');

  const getBarberName = (barberoId: string) => {
    return barberos.find((b) => b.id === barberoId)?.nombre || 'N/A';
  };

  const getServiceInfo = (servicioId: string) => {
    return servicios.find((s) => s.id === servicioId);
  };

  let filteredTurnos = turnos;

  if (filterEstado !== 'todos') {
    filteredTurnos = filteredTurnos.filter((t) => t.estado === filterEstado);
  }

  if (filterBarbero !== 'todos') {
    filteredTurnos = filteredTurnos.filter((t) => t.barberoId === filterBarbero);
  }

  const sortedTurnos = filteredTurnos.sort((a, b) => {
    const dateA = new Date(`${a.fecha}T${a.hora}`);
    const dateB = new Date(`${b.fecha}T${b.hora}`);
    return dateB.getTime() - dateA.getTime();
  });

  const handleCancelAppointment = (id: string) => {
    if (confirm('¿Estás seguro de que deseas cancelar este turno?')) {
      cancelarTurno(id);
      toast.success('Turno cancelado');
    }
  };

  const handleCompleteAppointment = (id: string) => {
    actualizarTurno(id, { estado: 'completado' });
    toast.success('Turno marcado como completado');
  };

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="filter-estado">Estado</Label>
          <Select value={filterEstado} onValueChange={(v) => setFilterEstado(v as typeof filterEstado)}>
            <SelectTrigger id="filter-estado" className="bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="confirmado">Confirmados</SelectItem>
              <SelectItem value="cancelado">Cancelados</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="filter-barbero">Barbero</Label>
          <Select value={filterBarbero} onValueChange={setFilterBarbero}>
            <SelectTrigger id="filter-barbero" className="bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              {barberos.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm mb-1">Total Citas</p>
            <p className="text-2xl font-bold text-foreground">{turnos.length}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm mb-1">Confirmadas</p>
            <p className="text-2xl font-bold text-foreground">{turnos.filter((t) => t.estado === 'confirmado').length}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm mb-1">Completadas</p>
            <p className="text-2xl font-bold text-primary">{turnos.filter((t) => t.estado === 'completado').length}</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm mb-1">Canceladas</p>
            <p className="text-2xl font-bold text-destructive">{turnos.filter((t) => t.estado === 'cancelado').length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Lista de turnos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[70vh] overflow-y-auto pr-1">
        {sortedTurnos.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No hay turnos que coincidan con los filtros
          </div>
        ) : (
          sortedTurnos.map((turno) => {
            const service = getServiceInfo(turno.servicioId);
            const barberName = getBarberName(turno.barberoId);

            return (
              <Card
                key={turno.id}
                className={`border-border ${
                  turno.estado === 'cancelado'
                    ? 'bg-muted/50 opacity-60'
                    : turno.estado === 'completado'
                      ? 'bg-primary/5'
                      : 'bg-card hover:border-accent'
                } transition-colors`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-foreground text-lg">{turno.cliente}</h3>
                      <p className="text-sm text-muted-foreground">{turno.email}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        turno.estado === 'confirmado'
                          ? 'bg-accent text-accent-foreground'
                          : turno.estado === 'completado'
                            ? 'bg-green-500/15 text-green-600 dark:text-green-400'
                            : 'bg-destructive/20 text-destructive'
                      }`}
                    >
                      {turno.estado === 'confirmado'
                        ? 'Confirmado'
                        : turno.estado === 'completado'
                          ? 'Completado'
                          : 'Cancelado'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(`${turno.fecha}`).toLocaleDateString('es-ES', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{turno.hora}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span>{barberName}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="w-4 h-4" />
                      <span>{service?.nombre} - €{service?.precio.toLocaleString() || 0}</span>
                    </div>
                  </div>

                  {/* Contacto */}
                  <div className="mb-4 p-3 bg-muted/50 rounded-md">
                    <p className="text-xs text-muted-foreground mb-1">Contacto</p>
                    <p className="text-sm text-foreground">{turno.telefono}</p>
                  </div>

                  {/* Acciones */}
                  {turno.estado === 'confirmado' && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleCompleteAppointment(turno.id)}
                        className="flex-1 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        <Check className="w-4 h-4" />
                        Completar
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleCancelAppointment(turno.id)}
                        className="flex-1 gap-2"
                      >
                        <X className="w-4 h-4" />
                        Cancelar
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

export default AppointmentsManager