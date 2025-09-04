"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { Calendar, ShoppingBag, Settings, CheckCircle, Package, Wrench } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { state: authState } = useAuth()
  const { state: cartState } = useCart()
  const router = useRouter()

  useEffect(() => {
    if (!authState.isLoading && !authState.isAuthenticated) {
      router.push("/login")
    }
  }, [authState.isLoading, authState.isAuthenticated, router])

  if (authState.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p>Cargando...</p>
        </div>
      </div>
    )
  }

  if (!authState.isAuthenticated) {
    return null
  }

  const user = authState.user!

  // Mock data for orders and appointments
  const recentOrders = [
    { id: 1, date: "2024-01-15", total: 89.99, status: "completed", items: 2 },
    { id: 2, date: "2024-01-10", total: 159.99, status: "processing", items: 1 },
    { id: 3, date: "2024-01-05", total: 45.99, status: "completed", items: 1 },
  ]

  const upcomingAppointments = [
    { id: 1, service: "Mantenimiento Preventivo", date: "2024-01-20", time: "10:00 AM", status: "confirmed" },
    { id: 2, service: "Cambio de Aceite", date: "2024-01-25", time: "2:00 PM", status: "pending" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Bienvenido, {user.name}</h1>
                <p className="text-muted-foreground">Gestiona tus servicios, pedidos y perfil desde aquí</p>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {user.role === "admin" ? "Administrador" : "Cliente"}
              </Badge>
            </div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Carrito Actual</p>
                      <p className="text-2xl font-bold">{cartState.itemCount}</p>
                    </div>
                    <ShoppingBag className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Pedidos Totales</p>
                      <p className="text-2xl font-bold">{recentOrders.length}</p>
                    </div>
                    <Package className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Citas Programadas</p>
                      <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
                    </div>
                    <Calendar className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Servicios Completados</p>
                      <p className="text-2xl font-bold">
                        {recentOrders.filter((o) => o.status === "completed").length}
                      </p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Package className="mr-2 h-5 w-5" />
                    Pedidos Recientes
                  </CardTitle>
                  <CardDescription>Tus últimos pedidos y su estado actual</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">Pedido #{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                          <p className="text-sm">{order.items} artículos</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">${order.total}</p>
                          <Badge variant={order.status === "completed" ? "default" : "secondary"}>
                            {order.status === "completed" ? "Completado" : "En Proceso"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    Ver Todos los Pedidos
                  </Button>
                </CardContent>
              </Card>

              {/* Upcoming Appointments */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    Próximas Citas
                  </CardTitle>
                  <CardDescription>Servicios programados y su estado</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{appointment.service}</p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.date} a las {appointment.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                            {appointment.status === "confirmed" ? "Confirmada" : "Pendiente"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                    <Link href="/agendar">Agendar Nueva Cita</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
                <CardDescription>Accede rápidamente a las funciones más utilizadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button asChild className="h-20 flex-col">
                    <Link href="/servicios">
                      <Wrench className="h-6 w-6 mb-2" />
                      Ver Servicios
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col bg-transparent">
                    <Link href="/productos">
                      <Package className="h-6 w-6 mb-2" />
                      Explorar Productos
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col bg-transparent">
                    <Link href="/agendar">
                      <Calendar className="h-6 w-6 mb-2" />
                      Agendar Cita
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-20 flex-col bg-transparent">
                    <Link href="/perfil">
                      <Settings className="h-6 w-6 mb-2" />
                      Configuración
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
