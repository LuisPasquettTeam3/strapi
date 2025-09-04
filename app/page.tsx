import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Wrench, Car, Settings, Shield, Clock, Star, CheckCircle, Phone, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                Tu Taller Mecánico de <span className="text-accent">Confianza</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-3xl mx-auto text-pretty">
                Servicios automotrices profesionales con más de 15 años de experiencia. Tecnología de punta y garantía
                en todos nuestros trabajos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/agendar">
                    <Calendar className="mr-2 h-5 w-5" />
                    Agendar Cita
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contacto">
                    <Phone className="mr-2 h-5 w-5" />
                    Contactar Ahora
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Servicios</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ofrecemos una amplia gama de servicios automotrices para mantener tu vehículo en perfectas condiciones
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Settings className="h-8 w-8" />,
                  title: "Mantenimiento Preventivo",
                  description: "Servicios regulares para prevenir averías y extender la vida útil de tu vehículo",
                  price: "Desde $899",
                },
                {
                  icon: <Car className="h-8 w-8" />,
                  title: "Diagnóstico Computarizado",
                  description: "Análisis completo con equipos de última generación para detectar fallas",
                  price: "Desde $450",
                },
                {
                  icon: <Wrench className="h-8 w-8" />,
                  title: "Reparación de Frenos",
                  description: "Mantenimiento y reparación completa del sistema de frenos",
                  price: "Desde $1200",
                },
                {
                  icon: <Shield className="h-8 w-8" />,
                  title: "Cambio de Aceite",
                  description: "Cambio de aceite y filtros con productos de primera calidad",
                  price: "Desde $500",
                },
                {
                  icon: <Settings className="h-8 w-8" />,
                  title: "Reparación de Motor",
                  description: "Reparación especializada de motores con garantía extendida",
                  price: "Desde $2999",
                },
                {
                  icon: <Car className="h-8 w-8" />,
                  title: "Alineación y Balanceo",
                  description: "Servicio completo de alineación y balanceo de llantas",
                  price: "Desde $650",
                },
              ].map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="text-accent">{service.icon}</div>
                      <Badge variant="secondary">{service.price}</Badge>
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/servicios">Ver Detalles</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Por Qué Elegirnos?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Somos tu mejor opción para el cuidado automotriz
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <CheckCircle className="h-12 w-12 text-accent" />,
                  title: "15+ Años de Experiencia",
                  description: "Amplia trayectoria en el sector automotriz",
                },
                {
                  icon: <Shield className="h-12 w-12 text-accent" />,
                  title: "Garantía Extendida",
                  description: "Todos nuestros trabajos incluyen garantía",
                },
                {
                  icon: <Clock className="h-12 w-12 text-accent" />,
                  title: "Servicio Rápido",
                  description: "Tiempos de entrega optimizados",
                },
                {
                  icon: <Star className="h-12 w-12 text-accent" />,
                  title: "Calidad Certificada",
                  description: "Técnicos certificados y equipos modernos",
                },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para Cuidar tu Vehículo?</h2>
            <p className="text-xl mb-8 opacity-90">
              Agenda tu cita hoy mismo y experimenta el mejor servicio automotriz de la ciudad
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/agendar">
                  <Calendar className="mr-2 h-5 w-5" />
                  Agendar Cita Ahora
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-accent bg-transparent"
                asChild
              >
                <Link href="/servicios">Ver Todos los Servicios</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
