"use client"

import type React from "react"
import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, Clock, Car, CheckCircle, AlertCircle } from "lucide-react"

const servicios = [
  "Cambio de Aceite",
  "Revisión General",
  "Frenos",
  "Transmisión",
  "Sistema Eléctrico",
  "Aire Acondicionado",
  "Alineación y Balanceo",
  "Diagnóstico Computarizado",
]

const horarios = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

export default function AgendarPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleInfo: "",
    service: "",
    date: "",
    time: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        vehicleInfo: "",
        service: "",
        date: "",
        time: "",
        message: "",
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Agendar Cita</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Programa tu cita de manera rápida y sencilla. Te contactaremos para confirmar
              </p>
            </div>
          </div>
        </section>

        {/* Appointment Form */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center">
                      <Calendar className="mr-2 h-6 w-6 text-accent" />
                      Información de la Cita
                    </CardTitle>
                    <CardDescription>Completa todos los campos para agendar tu cita</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {submitStatus === "success" && (
                        <Alert className="border-green-200 bg-green-50">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <AlertDescription className="text-green-800">
                            ¡Cita agendada exitosamente! Te contactaremos para confirmar los detalles.
                          </AlertDescription>
                        </Alert>
                      )}

                      {submitStatus === "error" && (
                        <Alert variant="destructive">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>Error al agendar la cita. Por favor, intenta nuevamente.</AlertDescription>
                        </Alert>
                      )}

                      {/* Personal Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Información Personal</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Nombre Completo *</Label>
                            <Input
                              id="name"
                              name="name"
                              type="text"
                              placeholder="Tu nombre completo"
                              value={formData.name}
                              onChange={handleChange}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Teléfono *</Label>
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              placeholder="+1 (555) 123-4567"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Correo Electrónico *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="tu@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      {/* Vehicle Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Información del Vehículo</h3>
                        <div className="space-y-2">
                          <Label htmlFor="vehicleInfo">Marca, Modelo y Año *</Label>
                          <Input
                            id="vehicleInfo"
                            name="vehicleInfo"
                            type="text"
                            placeholder="Ej: Toyota Camry 2020"
                            value={formData.vehicleInfo}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>

                      {/* Service and Schedule */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Servicio y Horario</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Servicio Requerido *</Label>
                            <Select onValueChange={(value) => handleSelectChange("service", value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona un servicio" />
                              </SelectTrigger>
                              <SelectContent>
                                {servicios.map((servicio) => (
                                  <SelectItem key={servicio} value={servicio}>
                                    {servicio}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="date">Fecha Preferida *</Label>
                            <Input
                              id="date"
                              name="date"
                              type="date"
                              value={formData.date}
                              onChange={handleChange}
                              min={new Date().toISOString().split("T")[0]}
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Horario Preferido *</Label>
                          <Select onValueChange={(value) => handleSelectChange("time", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona un horario" />
                            </SelectTrigger>
                            <SelectContent>
                              {horarios.map((horario) => (
                                <SelectItem key={horario} value={horario}>
                                  {horario}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Additional Message */}
                      <div className="space-y-2">
                        <Label htmlFor="message">Mensaje Adicional (Opcional)</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Describe el problema o servicio específico que necesitas..."
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                        />
                      </div>

                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Agendando Cita..." : "Agendar Cita"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="mr-2 h-5 w-5 text-accent" />
                      Horarios de Atención
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="font-medium">Lunes - Viernes</p>
                      <p className="text-muted-foreground">8:00 AM - 6:00 PM</p>
                    </div>
                    <div>
                      <p className="font-medium">Sábados</p>
                      <p className="text-muted-foreground">9:00 AM - 4:00 PM</p>
                    </div>
                    <div>
                      <p className="font-medium">Domingos</p>
                      <p className="text-muted-foreground">Cerrado</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Car className="mr-2 h-5 w-5 text-accent" />
                      Servicios Populares
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Cambio de aceite y filtros</li>
                      <li>• Revisión de frenos</li>
                      <li>• Diagnóstico computarizado</li>
                      <li>• Mantenimiento preventivo</li>
                      <li>• Reparación de transmisión</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-accent">
                  <CardHeader>
                    <CardTitle className="text-accent">Contacto Directo</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="font-medium">Teléfono:</p>
                      <p className="text-lg">+1 (555) 123-4567</p>
                      <Button variant="outline" className="w-full mt-4 bg-transparent">
                        Llamar Ahora
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
