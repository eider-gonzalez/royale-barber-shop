"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { Calendar, Clock, Scissors, Users } from "lucide-react"

function AdminPage() {
  const { barberos, servicios, turnos } = useStore()

  const hoy = new Date().toLocaleDateString('sv-SE');

  const citasHoy = turnos.filter(t => {
    const fechaTurno = t.fecha.split("T")[0];
    return fechaTurno === hoy;
  }).length;

  const contadorCitasConfirmadas = turnos.filter(t => t.estado === "confirmado").length;
  const contadorCitasCompletadas = turnos.filter(t => t.estado === "completado").length;
  const contadorCitasCanceladas = turnos.filter(t => t.estado === "cancelado").length;
  const citasCompletadas = turnos.filter(t => t.estado === "completado");

  const ingresosEstimados = citasCompletadas.reduce((total, turno) => {
    const servicio = servicios.find(s => s.id === turno.servicioId);
    return total + (servicio?.precio || 0);
  }, 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Barberos</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{barberos.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Servicios</CardTitle>
            <Scissors className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{servicios.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Citas Hoy</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{citasHoy}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Citas Confirmadas</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contadorCitasConfirmadas}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Estadísticas Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Citas completadas</span>
              <span className="font-semibold">{contadorCitasCompletadas}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Citas pendientes</span>
              <span className="font-semibold">{contadorCitasConfirmadas}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Citas Canceladas</span>
              <span className="font-semibold">{contadorCitasCanceladas}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Ingresos estimados</span>
              <span className="font-semibold">${ingresosEstimados.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdminPage