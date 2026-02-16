'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
// import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Edit2, Trash2, Plus } from 'lucide-react';
// import { toast } from 'sonner';

function ScheduleManager() {
  const { barberos, obtenerTurnosDelDia } = useStore();
  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString('sv-SE')
  );
  const [selectedBarbero, setSelectedBarbero] = useState(barberos[0]?.id || '');

  const turnosDelDia = obtenerTurnosDelDia(selectedDate).filter(
    (t) => t.barberoId === selectedBarbero
  );

  const selectedBarberoData = barberos.find((b) => b.id === selectedBarbero);

  if (!selectedBarberoData) {
    return <div>No hay barbero seleccionado</div>;
  }

  const HORAS_DISPONIBLES = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30', '18:00'
  ];

  const horasOcupadas = turnosDelDia.map((t) => t.hora);

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="barbero-schedule">Barbero</Label>
          <Select value={selectedBarbero} onValueChange={setSelectedBarbero}>
            <SelectTrigger id="barbero-schedule" className="bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {barberos.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="date-schedule">Fecha</Label>
          <Input
            id="date-schedule"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-input border-border"
          />
        </div>
      </div>

      {/* Información del barbero y disponibilidad del día */}
      {selectedBarberoData && (
        <div className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{selectedBarberoData.nombre}</span>
                <span className="text-sm font-normal text-muted-foreground">
                  {turnosDelDia.length} turno(s) hoy
                </span>
              </CardTitle>
              <CardDescription>
                Teléfono: {selectedBarberoData.telefono} | Experiencia: {selectedBarberoData.experiencia} años
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Mostrar disponibilidad del día seleccionado */}
          {(() => {
            const date = new Date(selectedDate + 'T00:00:00');
            const diaSemana = date.toLocaleDateString('es-ES', { weekday: 'long' }).toLowerCase();
            const diasMap: { [key: string]: keyof typeof selectedBarberoData.disponibilidad } = {
              'lunes': 'lunes',
              'martes': 'martes',
              'miércoles': 'miercoles',
              'jueves': 'jueves',
              'viernes': 'viernes',
              'sábado': 'sabado',
              'domingo': 'domingo'
            };
            const diaDisp = diasMap[diaSemana];
            const disponibilidad = diaDisp ? selectedBarberoData.disponibilidad[diaDisp] : null;

            return (
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="pt-6">
                  {disponibilidad?.trabaja ? (
                    <p className="text-sm text-foreground">
                      <strong>Horario:</strong> {disponibilidad.horaInicio} - {disponibilidad.horaFin}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      <strong>Estado:</strong> Cerrado este día
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })()}
        </div>
      )}

      {/* Grid de horarios */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {HORAS_DISPONIBLES.map((hora) => {
          const estaOcupada = horasOcupadas.includes(hora);
          const turno = turnosDelDia.find((t) => t.hora === hora);

          // Verificar si la hora está dentro del horario del barbero
          const date = new Date(selectedDate + 'T00:00:00');
          const diaSemana = date.toLocaleDateString('es-ES', { weekday: 'long' }).toLowerCase();
          const diasMap: { [key: string]: keyof typeof selectedBarberoData.disponibilidad } = {
            'lunes': 'lunes',
            'martes': 'martes',
            'miércoles': 'miercoles',
            'jueves': 'jueves',
            'viernes': 'viernes',
            'sábado': 'sabado',
            'domingo': 'domingo'
          };
          const diaDisp = diasMap[diaSemana];
          const disponibilidad = diaDisp ? selectedBarberoData.disponibilidad[diaDisp] : null;

          let estaDentroDeHorario = true;
          if (disponibilidad) {
            const [horaNum, minNum] = hora.split(':').map(Number);
            const [inicioNum, inicioMin] = disponibilidad.horaInicio.split(':').map(Number);
            const [finNum, finMin] = disponibilidad.horaFin.split(':').map(Number);

            const horaMilis = horaNum * 60 + minNum;
            const inicioMilis = inicioNum * 60 + inicioMin;
            const finMilis = finNum * 60 + finMin;

            estaDentroDeHorario = horaMilis >= inicioMilis && horaMilis < finMilis;
          } else {
            estaDentroDeHorario = false;
          }

          return (
            <div
              key={hora}
              className={`p-3 rounded-lg border-2 transition-all ${estaOcupada
                  ? 'bg-muted border-muted-foreground cursor-not-allowed'
                  : !estaDentroDeHorario
                    ? 'bg-muted border-border cursor-not-allowed opacity-50'
                    : 'bg-background border-border hover:border-accent'
                }`}
            >
              <p className="font-semibold text-center text-foreground mb-2">{hora}</p>
              {estaOcupada && turno ? (
                <div className="text-xs">
                  <p className="text-muted-foreground font-medium truncate">{turno.cliente}</p>
                  <p className="text-muted-foreground text-xs">Ocupada</p>
                </div>
              ) : !estaDentroDeHorario ? (
                <p className="text-xs text-center text-muted-foreground">Cerrado</p>
              ) : (
                <p className="text-xs text-center text-muted-foreground">Disponible</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Resumen */}
      <Card className="bg-accent/10 border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg">Resumen de Ocupación</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Turnos Confirmados</p>
            <p className="text-2xl font-bold text-foreground">{turnosDelDia.length}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Horarios Disponibles</p>
            <p className="text-2xl font-bold text-foreground">
              {HORAS_DISPONIBLES.length - turnosDelDia.length}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ScheduleManager