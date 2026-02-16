import BookingForm from "./BookingForm"
import ThemeToggle from "./ThemeToggle"

function BookingPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="absolute right-4 top-4 cursor-pointer ">
            <ThemeToggle />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Reserva Tu Turno</h1>
          <p className="text-lg text-muted-foreground">Elige la mejor hora para tu corte de cabello</p>
        </div>

        {/* Formulario de reserva */}
        <div className="bg-card rounded-lg shadow-lg p-6 md:p-8">
          <BookingForm />
        </div>
      </div>
    </div>
  )
}

export default BookingPage