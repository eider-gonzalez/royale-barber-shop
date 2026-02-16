import { create } from 'zustand';

export interface DisponibilidadDia {
  trabaja: boolean;
  horaInicio: string;
  horaFin: string;
}

export interface DisponibilidadSemanal {
  lunes: DisponibilidadDia;
  martes: DisponibilidadDia;
  miercoles: DisponibilidadDia;
  jueves: DisponibilidadDia;
  viernes: DisponibilidadDia;
  sabado: DisponibilidadDia;
  domingo: DisponibilidadDia;
}

export interface Barbero {
  id: string;
  nombre: string;
  telefono: string;
  experiencia: number;
  disponibilidad: DisponibilidadSemanal;
}

export interface Servicio {
  id: string;
  nombre: string;
  duracion: number;
  precio: number;
  descripcion: string;
}

export interface Turno {
  id: string;
  barberoId: string;
  servicioId: string;
  cliente: string;
  email: string;
  telefono: string;
  fecha: string;
  hora: string;
  estado: 'confirmado' | 'completado' | 'cancelado';
}

interface StoreState {
  barberos: Barbero[];
  servicios: Servicio[];
  turnos: Turno[];

  // Acciones para barberos
  agregarBarbero: (barbero: Barbero) => void;
  actualizarBarbero: (id: string, barbero: Partial<Barbero>) => void;
  eliminarBarbero: (id: string) => void;

  // Acciones para servicios
  agregarServicio: (servicio: Servicio) => void;
  actualizarServicio: (id: string, servicio: Partial<Servicio>) => void;
  eliminarServicio: (id: string) => void;

  // Acciones para turnos
  agregarTurno: (turno: Turno) => void;
  actualizarTurno: (id: string, turno: Partial<Turno>) => void;
  cancelarTurno: (id: string) => void;
  obtenerTurnosDelBarbero: (barberoId: string) => Turno[];
  obtenerTurnosDelDia: (fecha: string) => Turno[];
  horariosDisponibles: (barberoId: string, fecha: string) => string[];
}

const HORAS_DISPONIBLES = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
];

export const useStore = create<StoreState>((set, get) => ({
  barberos: [
    {
      id: '1',
      nombre: 'Juan Martínez',
      telefono: '+57 324 207 8956',
      experiencia: 8,
      disponibilidad: {
        lunes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        martes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        miercoles: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        jueves: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        viernes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        sabado: { trabaja: true, horaInicio: '10:00', horaFin: '14:00' },
        domingo: { trabaja: false, horaInicio: '00:00', horaFin: '00:00' }
      }
    },
    {
      id: '2',
      nombre: 'Pablo Sanchez',
      telefono: '+57 324 207 8956',
      experiencia: 8,
      disponibilidad: {
        lunes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        martes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        miercoles: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        jueves: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        viernes: { trabaja: true, horaInicio: '09:00', horaFin: '18:00' },
        sabado: { trabaja: true, horaInicio: '10:00', horaFin: '14:00' },
        domingo: { trabaja: false, horaInicio: '00:00', horaFin: '00:00' }
      }
    },
  ],

  servicios: [
    {
      id: '1',
      nombre: 'Corte Clásico',
      duracion: 30,
      precio: 25000,
      descripcion: 'Corte tradicional con tijeras y máquina'
    },
    {
      id: '2',
      nombre: 'Corte + Barba',
      duracion: 45,
      precio: 40000,
      descripcion: 'Corte de cabello y afeitado de barba'
    },
    {
      id: '3',
      nombre: 'Afeitado Premium',
      duracion: 30,
      precio: 20000,
      descripcion: 'Afeitado con espuma de afeitar premium'
    },
    {
      id: '4',
      nombre: 'Tinte de Barba',
      duracion: 20000,
      precio: 15,
      descripcion: 'Tinte profesional para barba'
    },
    {
      id: '5',
      nombre: 'Combo Completo',
      duracion: 60,
      precio: 60000,
      descripcion: 'Corte, barba y tinte incluidos'
    }
  ],

  turnos: [
    {
      id: '1',
      barberoId: '1',
      servicioId: '1',
      cliente: 'Juan Martínez',
      email: 'juan@gmail.com',
      telefono: '+57 324 207 8956',
      fecha: '2026-02-13T00:00:00',
      hora: '10:00',
      estado: 'confirmado'
    },
    {
      id: '2',
      barberoId: '1',
      servicioId: '1',
      cliente: 'Andres Martínez',
      email: 'juan@gmail.com',
      telefono: '+57 324 207 8956',
      fecha: '2026-02-13T00:00:00',
      hora: '09:00',
      estado: 'confirmado'
    },
    {
      id: '3',
      barberoId: '1',
      servicioId: '1',
      cliente: 'Juan Martínez',
      email: 'juan@gmail.com',
      telefono: '+57 324 207 8956',
      fecha: '2026-02-13T00:00:00',
      hora: '16:00',
      estado: 'confirmado'
    },
    {
      id: '4',
      barberoId: '1',
      servicioId: '1',
      cliente: 'Juan Martínez',
      email: 'juan@gmail.com',
      telefono: '+57 324 207 8956',
      fecha: '2026-02-13T00:00:00',
      hora: '15:00',
      estado: 'confirmado'
    },
    {
      id: '5',
      barberoId: '1',
      servicioId: '1',
      cliente: 'Juan Martínez',
      email: 'juan@gmail.com',
      telefono: '+57 324 207 8956',
      fecha: '2026-02-13T00:00:00',
      hora: '11:00',
      estado: 'cancelado'
    },
  ],

  agregarBarbero: (barbero) => set((state) => ({
    barberos: [...state.barberos, barbero]
  })),

  actualizarBarbero: (id, updates) => set((state) => ({
    barberos: state.barberos.map((b) =>
      b.id === id ? { ...b, ...updates } : b
    )
  })),

  eliminarBarbero: (id) => set((state) => ({
    barberos: state.barberos.filter((b) => b.id !== id)
  })),

  agregarServicio: (servicio) => set((state) => ({
    servicios: [...state.servicios, servicio]
  })),

  actualizarServicio: (id, updates) => set((state) => ({
    servicios: state.servicios.map((s) =>
      s.id === id ? { ...s, ...updates } : s
    )
  })),

  eliminarServicio: (id) => set((state) => ({
    servicios: state.servicios.filter((s) => s.id !== id)
  })),

  agregarTurno: (turno) => set((state) => ({
    turnos: [...state.turnos, turno]
  })),

  actualizarTurno: (id, updates) => set((state) => ({
    turnos: state.turnos.map((t) =>
      t.id === id ? { ...t, ...updates } : t
    )
  })),

  cancelarTurno: (id) => set((state) => ({
    turnos: state.turnos.map((t) =>
      t.id === id ? { ...t, estado: 'cancelado' } : t
    )
  })),

  obtenerTurnosDelBarbero: (barberoId) => {
    const { turnos } = get();
    return turnos.filter((t) => t.barberoId === barberoId && t.estado !== 'cancelado');
  },

  obtenerTurnosDelDia: (fecha) => {
    const { turnos } = get();
    return turnos.filter(
      (t) => t.fecha.startsWith(fecha) && t.estado !== 'cancelado'
    );
  },

  horariosDisponibles: (barberoId, fecha) => {
    const { obtenerTurnosDelBarbero, barberos } = get();
    const barbero = barberos.find((b) => b.id === barberoId);

    if (!barbero) return [];

    // Obtener el día de la semana
    const date = new Date(fecha + 'T00:00:00');
    const diaSemana = date.toLocaleDateString('es-ES', { weekday: 'long' }).toLowerCase();
    const diasMap: { [key: string]: keyof DisponibilidadSemanal } = {
      'lunes': 'lunes',
      'martes': 'martes',
      'miércoles': 'miercoles',
      'jueves': 'jueves',
      'viernes': 'viernes',
      'sábado': 'sabado',
      'domingo': 'domingo'
    };

    const diaDisponibilidad = diasMap[diaSemana];
    if (!diaDisponibilidad || !barbero.disponibilidad[diaDisponibilidad].trabaja) {
      return [];
    }

    const { horaInicio, horaFin } = barbero.disponibilidad[diaDisponibilidad];
    const turnosDelBarbero = obtenerTurnosDelBarbero(barberoId);
    const turnosDelDia = turnosDelBarbero.filter((t) =>  t.fecha.startsWith(fecha));

    return HORAS_DISPONIBLES.filter((hora) => {
      const [horaNum, minNum] = hora.split(':').map(Number);
      const [inicioNum, inicioMin] = horaInicio.split(':').map(Number);
      const [finNum, finMin] = horaFin.split(':').map(Number);

      const horaMilis = horaNum * 60 + minNum;
      const inicioMilis = inicioNum * 60 + inicioMin;
      const finMilis = finNum * 60 + finMin;

      const estaDentroDeHorario = horaMilis >= inicioMilis && horaMilis < finMilis;
      const noTieneReserva = !turnosDelDia.some((t) => t.hora === hora);

      return estaDentroDeHorario && noTieneReserva;
    });
  }
}));
