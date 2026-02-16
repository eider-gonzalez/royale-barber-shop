# BarberShop Pro - Sistema de Gestión de Turnos

Una aplicación moderna y profesional para gestionar turnos en una barbería. Construida con Next.js 16, React 19, TypeScript y Tailwind CSS con autenticación protegida para administradores.

## ✨ Características

### 🎯 Para Clientes
- **Reserva de Turnos Intuitiva**: Selecciona barbero, servicio, fecha y hora disponible
- **Respeto a Horarios**: Solo muestra horarios dentro de la disponibilidad del barbero
- **Servicios Detallados**: Información completa de cada servicio (precio, duración, descripción)
- **Confirmación Inmediata**: Recibe confirmación al reservar

### 👨‍💼 Para Administradores
- **Acceso Seguro**: Autenticación con contraseña (demo: Admin123)
- **Dashboard Completo**: Panel de control integral con estadísticas
- **Gestión de Barberos**: Crear, editar barberos con disponibilidad semanal por día
- **Gestión de Horarios**: Visualización de calendario con ocupación de citas
- **Gestión de Servicios**: Crear, editar y eliminar servicios
- **Gestión de Citas**: Ver, completar o cancelar turnos
- **Estadísticas**: Seguimiento de citas confirmadas, completadas y canceladas

## 🏗️ Estructura Técnica

### Stack Tecnológico
- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **UI Components**: shadcn/ui
- **Estilos**: Tailwind CSS
- **Estado Global**: Zustand
- **Notificaciones**: Sonner
- **Iconos**: Lucide React

### Arquitectura
```
/app
  - layout.tsx (Root layout)
  - globals.css (Estilos globales con tema profesional)
  - page.tsx (Página de reservas públicas)
  - middleware.ts (Protección de rutas /admin)
  - login/
    - page.tsx (Página de login)
  - admin/
    - layout.tsx (Layout del panel admin)
    - page.tsx (Resumen/Dashboard)
    - barberos/
      - page.tsx (Gestión de barberos)
    - servicios/
      - page.tsx (Gestión de servicios)
    - agenda/
      - page.tsx (Gestión de horarios)

/components
  - bookingPage.tsx (Página de reservas)
  - bookingForm.tsx (Formulario de reserva)
  - barberosManager.tsx (Gestión de barberos con disponibilidad semanal)
  - scheduleManager.tsx (Gestor de horarios)
  - servicesManager.tsx (Gestor de servicios)
  - appointmentsManager.tsx (Gestor de citas)

/lib
  - store.ts (Estado global con Zustand)
  - utils.ts (Utilidades)
```

## 🎨 Diseño y Paleta de Colores

### Tema Profesional Clásico
- **Color Primario**: Azul vibrante (OKLCH 0.67 0.16 245)
- **Acentos**: Azul claro suave para hover y estados activos
- **Secundarios**: Gris oscuro profesional
- **Fondos**: Blanco limpio en modo claro / Negro profundo en modo oscuro
- **Estado destructivo**: Rojo intenso para acciones críticas

### Características de Diseño
- Interfaz limpia y moderna
- Navegación intuitiva
- Formularios accesibles
- Componentes responsivos (mobile-first)
- Indicadores visuales claros

## 🚀 Cómo Usar

### Instalación
```bash
# Clonar repositorio
git clone <repo-url>
cd barbershop-pro

# Instalar dependencias
npm install
# o
pnpm install

# Ejecutar en desarrollo
npm run dev
# o
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

### Uso

#### Página de Reservas (Pública)
1. Selecciona un barbero de la lista disponible
2. Elige el servicio que deseas
3. Ingresa tus datos personales (nombre, email, teléfono)
4. Elige la fecha deseada (solo se muestran horarios dentro de la disponibilidad del barbero)
5. Selecciona una hora disponible
6. Confirma tu reserva

#### Panel de Administración
1. Accede a `/login` con la contraseña: `Admin123`
2. **Resumen**: Dashboard con estadísticas generales
3. **Barberos**: 
   - Crear, editar o eliminar barberos
   - Configurar disponibilidad semanal para cada día (trabaja sí/no, hora inicio, hora fin)
   - Esta configuración se usa tanto en la página pública como en la agenda
4. **Servicios**: Crear, editar o eliminar servicios
5. **Agenda**: Visualiza el calendario de ocupación diaria por barbero
   - Muestra los horarios disponibles según la configuración del barbero
   - Indica claramente qué horas están ocupadas, disponibles o fuera del horario

## 📊 Datos Iniciales

### Barberos
- **Juan Martínez** (8 años de experiencia)
  - Lunes - Viernes: 09:00 - 18:00
  - Sábado: 10:00 - 14:00
  - Domingo: Cerrado

### Servicios
- Corte Clásico - €25.000 (30 min)
- Corte + Barba - €40.000 (45 min)
- Afeitado Premium - €20.000 (30 min)
- Tinte de Barba - €15.000 (20 min)
- Combo Completo - €60.000 (60 min)

### Horarios de Sistema
Sistema de 30 minutos: 09:00, 09:30, 10:00... 18:00
Los horarios se filtran según la disponibilidad del barbero en cada día

## 🔄 Flujo de Datos

El estado global se gestiona con Zustand, permitiendo:
- Persistencia de datos en memoria durante la sesión
- Actualización reactiva de componentes
- Cálculo automático de horarios disponibles
- Filtrado eficiente de citas

## 🎯 Funcionalidades de Estado Global (Zustand)

```typescript
// Acciones disponibles
agregarBarbero(barbero)
actualizarBarbero(id, updates)
eliminarBarbero(id)

agregarServicio(servicio)
actualizarServicio(id, updates)
eliminarServicio(id)

agregarTurno(turno)
actualizarTurno(id, updates)
cancelarTurno(id)

obtenerTurnosDelBarbero(barberoId)
obtenerTurnosDelDia(fecha)
horariosDisponibles(barberoId, fecha)
```

## 📱 Responsividad

La aplicación es completamente responsiva:
- **Mobile First**: Diseñada para móviles en primer lugar
- **Tablets**: Optimizada para tablets con grid adaptativo
- **Desktop**: Layout completo con múltiples columnas

## 🌍 Internacionalización

Todo el contenido de la interfaz está en español (es-ES):
- Fechas formateadas según locale español
- Textos, etiquetas y mensajes en español
- Validaciones de entrada

## 🔐 Autenticación y Seguridad

### Autenticación de Administrador
- Contraseña demo: `Admin123`
- Autenticación simulada con cookies (desarrollo)
- proxy protege todas las rutas bajo `/admin`
- No incluye autenticación de clientes (no requieren login)

### Notas de Seguridad
Esta es una aplicación frontend-only para demostración:
- Los datos se almacenan solo en memoria (sesión)
- No persiste datos entre sesiones (se pierden al recargar)
- Para producción, requeriría:
  - Backend con base de datos
  - Autenticación real (OAuth, JWT)
  - Validación segura de contraseñas
  - HTTPS obligatorio

## 🚢 Deployment

La aplicación está lista para ser desplegada en Vercel:

```bash
# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo licencia MIT.

---

**Desarrollado de la interfaz usando v0.app**
