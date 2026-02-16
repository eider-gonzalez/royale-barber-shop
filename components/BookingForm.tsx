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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Check } from 'lucide-react';

function BookingForm() {
  const { barberos, servicios, horariosDisponibles, agregarTurno } = useStore();
  const [formData, setFormData] = useState({
    cliente: '',
    email: '',
    telefono: '',
    barberoId: barberos[0]?.id || '',
    servicioId: servicios[0]?.id || '',
    fecha: '',
    hora: '',
  });
  const [horariosDisp, setHorariosDisp] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFecha = e.target.value;
    setFormData({ ...formData, fecha: newFecha, hora: '' });

    if (newFecha) {
      const horarios = horariosDisponibles(formData.barberoId, newFecha);
      setHorariosDisp(horarios);
    }
  };

  const handleBarberoChange = (value: string) => {
    setFormData({ ...formData, barberoId: value, hora: '' });
    if (formData.fecha) {
      const horarios = horariosDisponibles(value, formData.fecha);
      setHorariosDisp(horarios);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.cliente || !formData.email || !formData.telefono || !formData.fecha || !formData.hora) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    const nuevoTurno = {
      id: Date.now().toString(),
      barberoId: formData.barberoId,
      servicioId: formData.servicioId,
      cliente: formData.cliente,
      email: formData.email,
      telefono: formData.telefono,
      fecha: formData.fecha,
      hora: formData.hora,
      estado: 'confirmado' as const,
    };

    agregarTurno(nuevoTurno);
    toast.success('Turno reservado con éxito');
    setSubmitted(true);
    setFormData({
      cliente: '',
      email: '',
      telefono: '',
      barberoId: barberos[0]?.id || '',
      servicioId: servicios[0]?.id || '',
      fecha: '',
      hora: '',
    });
    setHorariosDisp([]);

    setTimeout(() => setSubmitted(false), 4000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
          <Check className="w-8 h-8 text-accent-foreground" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">¡Turno Confirmado!</h3>
        <p className="text-muted-foreground">
          Recibirás un correo de confirmación en tu bandeja de entrada
        </p>
      </div>
    );
  }

  const selectedServicio = servicios.find((s) => s.id === formData.servicioId);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="cliente">Nombre Completo</Label>
        <Input
          id="cliente"
          placeholder="Tu nombre"
          value={formData.cliente}
          onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
          className="bg-input border-border"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Correo Electrónico</Label>
        <Input
          id="email"
          type="email"
          placeholder="tu@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="bg-input border-border"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="telefono">Teléfono</Label>
        <Input
          id="telefono"
          placeholder="+34 612 345 678"
          value={formData.telefono}
          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          className="bg-input border-border"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="barbero">Barbero</Label>
        <Select value={formData.barberoId} onValueChange={handleBarberoChange}>
          <SelectTrigger id="barbero" className="bg-input border-border">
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
        <Label htmlFor="servicio">Servicio</Label>
        <Select value={formData.servicioId} onValueChange={(v) => setFormData({ ...formData, servicioId: v })}>
          <SelectTrigger id="servicio" className="bg-input border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {servicios.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.nombre} - €{s.precio}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedServicio && (
          <p className="text-sm text-muted-foreground">
            {selectedServicio.descripcion} ({selectedServicio.duracion} min)
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="fecha">Fecha</Label>
        <Input
          id="fecha"
          type="date"
          value={formData.fecha}
          onChange={handleDateChange}
          className="bg-input border-border"
          min={new Date().toISOString().split('T')[0]}
        />
      </div>

      {formData.fecha && (
        <div className="space-y-2">
          <Label htmlFor="hora">Hora</Label>
          {horariosDisp.length > 0 ? (
            <Select value={formData.hora} onValueChange={(h) => setFormData({ ...formData, hora: h })}>
              <SelectTrigger id="hora" className="bg-input border-border">
                <SelectValue placeholder="Selecciona una hora" />
              </SelectTrigger>
              <SelectContent>
                {horariosDisp.map((h) => (
                  <SelectItem key={h} value={h}>
                    {h}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <div className="p-3 bg-muted rounded-md text-sm text-muted-foreground text-center">
              No hay horarios disponibles para esta fecha
            </div>
          )}
        </div>
      )}

      <Button
        type="submit"
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-10 cursor-pointer "
        disabled={!horariosDisp.length && !!formData.fecha}
      >
        Reservar Ahora
      </Button>
    </form>
  );
}

export default BookingForm