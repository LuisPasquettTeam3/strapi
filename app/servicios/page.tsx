"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/contexts/cart-context"
import { useServices } from "@/hooks/use-strapi"
import { Settings, Car, Wrench, Shield, Zap, Gauge, Battery, Calendar, Clock, CheckCircle, Loader2 } from "lucide-react"
import { useState } from "react"

const categories = ["Todos", "Mantenimiento", "Reparación", "Diagnóstico", "Eléctrico", "Climatización"]

const getServiceIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "mantenimiento":
      return <Settings className="h-8 w-8" />
    case "reparación":
      return <Wrench className="h-8 w-8" />
    case "diagnóstico":
      return <Zap className="h-8 w-8" />
    case "eléctrico":
      return <Battery className="h-8 w-8" />
    case "climatización":
      return <Shield className="h-8 w-8" />
    case "llantas":
      return <Gauge className="h-8 w-8" />
    default:
      return <Car className="h-8 w-8" />
  }
}

export default function ServiciosPage() {
  const { addItem } = useCart()
  const { services, loading, error } = useServices()
  const [selectedCategory, setSelectedCategory] = useState("Todos")

  const filteredServices =
    selectedCategory === "Todos" ? services : services.filter((service) => service.category === selectedCategory)

  const handleAddToCart = (service: (typeof services)[0]) => {
    addItem({
      id: service.id,
      name: service.name,
      price: service.price,
      category: service.category,
      type: "service",
      duration: service.duration,
    })

    // This will be handled by the cart context and navbar badge update
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Nuestros Servicios</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Servicios automotrices profesionales con garantía y la mejor tecnología del mercado
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center mb-12">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>

            {/* Loading and Error States */}
            {loading && (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin" />
                <span className="ml-2">Cargando servicios...</span>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <p className="text-destructive mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>Reintentar</Button>
              </div>
            )}

            {/* Services Grid */}
            {!loading && !error && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="aspect-video bg-muted relative">
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 left-4" variant="secondary">
                        {service.category}
                      </Badge>
                    </div>

                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="text-accent">{getServiceIcon(service.category)}</div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-accent">${service.price.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {service.duration}
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-xl">{service.name}</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <CardDescription className="text-base">{service.description}</CardDescription>

                      {/* Features Display */}
                      {service.features && service.features.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2">Incluye:</h4>
                          <ul className="space-y-1">
                            {service.features.map((feature, index) => (
                              <li key={index} className="flex items-center text-sm">
                                <CheckCircle className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <Separator />

                      <div className="flex gap-2">
                        <Button className="flex-1" onClick={() => handleAddToCart(service)}>
                          <Calendar className="mr-2 h-4 w-4" />
                          Agendar Servicio
                        </Button>
                        <Button variant="outline" size="sm">
                          Más Info
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* No Services Found Message */}
            {!loading && !error && filteredServices.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No se encontraron servicios en esta categoría.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿No encuentras lo que buscas?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contáctanos para servicios personalizados y cotizaciones especiales
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/contacto">Contactar Ahora</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/agendar">Agendar Consulta</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
