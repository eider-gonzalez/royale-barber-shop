'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, BarChart3, Users, Calendar, Scissors, Clock } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const handleLogout = () => {
    document.cookie = 'admin_auth=; path=/; max-age=0';
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="bg-primary text-primary-foreground shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          <h1 className="text-2xl font-bold tracking-tight">
            Royale Barber Shop
          </h1>

          <div className="flex items-center gap-3">

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Logout */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-primary-foreground hover:bg-primary-foreground cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar sesión
            </Button>

          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-card border-r border-border min-h-screen">
          <nav className="p-4 space-y-2">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent text-foreground hover:text-accent-foreground transition-colors"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Resumen</span>
            </Link>
            <Link
              href="/admin/barberos"
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent text-foreground hover:text-accent-foreground transition-colors"
            >
              <Users className="w-5 h-5" />
              <span>Barberos</span>
            </Link>
            <Link
              href="/admin/servicios"
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent text-foreground hover:text-accent-foreground transition-colors"
            >
              <Scissors className="w-5 h-5" />
              <span>Servicios</span>
            </Link>
            <Link
              href="/admin/agenda"
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent text-foreground hover:text-accent-foreground transition-colors"
            >
              <Calendar className="w-5 h-5" />
              <span>Agenda</span>
            </Link>
            <Link
              href="/admin/turnos"
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-accent text-foreground hover:text-accent-foreground transition-colors"
            >
              <Clock className="w-5 h-5" />
              <span>Turnos</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default Layout