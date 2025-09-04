import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Award, Users, Wrench, Shield, Star, Calendar } from "lucide-react"
import TeamCarousel from "@/components/TeamCarousel"
import Link from "next/link"

export default function NosotrosPage() {
  const teamMembers = [
  {
    name: "Carlos Rodríguez",
    position: "Director General",
    experience: "20+ años",
    specialization: "Gestión y Diagnóstico Avanzado",
    image: "team1.jpg",
  },
  {
    name: "María González",
    position: "Jefa de Taller",
    experience: "15+ años",
    specialization: "Sistemas Eléctricos y Electrónicos",
    image: "Team2.jpg",
  },
  {
    name: "José Martínez",
    position: "Técnico Senior",
    experience: "12+ años",
    specialization: "Motor y Transmisión",
    image: "team3.jpg",
  },
  {
    name: "Ana López",
    position: "Especialista en Frenos",
    experience: "10+ años",
    specialization: "Sistemas de Frenado y Suspensión",
    image: "Team4.jpg",
  },
]

  const certifications = [
    { name: "Certificación ASE", description: "Automotive Service Excellence" },
    { name: "Certificación NATEF", description: "National Automotive Technicians Education Foundation" },
    { name: "Certificación Bosch", description: "Diagnóstico Computarizado Avanzado" },
    { name: "ISO 9001:2015", description: "Sistema de Gestión de Calidad" },
  ]

  const achievements = [
    { year: "2009", milestone: "Fundación de AutoTaller Pro" },
    { year: "2012", milestone: "Primera certificación ASE del equipo" },
    { year: "2015", milestone: "Expansión de instalaciones y equipos" },
    { year: "2018", milestone: "Implementación de diagnóstico computarizado" },
    { year: "2020", milestone: "Certificación ISO 9001:2015" },
    { year: "2023", milestone: "Más de 10,000 vehículos atendidos" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Sobre Nosotros</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Más de 15 años brindando servicios automotrices de excelencia con pasión, experiencia y tecnología de
                punta
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Nuestra Historia</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    AutoTaller Pro nació en 2009 con una visión clara: brindar servicios automotrices de la más alta
                    calidad, combinando la experiencia tradicional con la tecnología más avanzada del mercado.
                  </p>
                  <p>
                    Fundado por Carlos Rodríguez, un mecánico con más de 20 años de experiencia, nuestro taller comenzó
                    como un pequeño negocio familiar y ha crecido hasta convertirse en uno de los talleres más
                    confiables de la región.
                  </p>
                  <p>
                    Hoy en día, contamos con un equipo de técnicos altamente capacitados, equipos de diagnóstico de
                    última generación y un compromiso inquebrantable con la satisfacción de nuestros clientes.
                  </p>
                </div>
                <div className="mt-8">
                  <Button size="lg" asChild>
                    <Link href="/contacto">Conoce Más Sobre Nosotros</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img
                    src="historia.jpg"
                    alt="Taller AutoTaller Pro"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold">15+</div>
                    <div className="text-sm">Años de Experiencia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Valores</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Los principios que guían nuestro trabajo diario y nuestra relación con los clientes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Confianza</h3>
                  <p className="text-muted-foreground">
                    Construimos relaciones duraderas basadas en la honestidad y transparencia
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Star className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Excelencia</h3>
                  <p className="text-muted-foreground">
                    Nos esforzamos por superar las expectativas en cada servicio que brindamos
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Wrench className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Innovación</h3>
                  <p className="text-muted-foreground">
                    Adoptamos las últimas tecnologías para ofrecer diagnósticos precisos
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Users className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Compromiso</h3>
                  <p className="text-muted-foreground">Dedicados al cuidado de tu vehículo como si fuera nuestro</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team */}
        {/* Team */}
<section className="py-16">
  <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestro Equipo</h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Técnicos certificados con años de experiencia y pasión por la excelencia automotriz
      </p>
    </div>
    <TeamCarousel teamMembers={teamMembers} />
  </div>
</section>

        {/* Timeline */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestra Trayectoria</h2>
              <p className="text-lg text-muted-foreground">
                Los hitos más importantes en nuestro camino hacia la excelencia
              </p>
            </div>

            <div className="space-y-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
                      {achievement.year.slice(-2)}
                    </div>
                  </div>
                  <Card className="flex-1">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{achievement.milestone}</h3>
                          <p className="text-sm text-muted-foreground">{achievement.year}</p>
                        </div>
                        <Calendar className="h-5 w-5 text-accent" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Certificaciones y Reconocimientos</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Nuestro compromiso con la calidad respaldado por las certificaciones más importantes del sector
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {certifications.map((cert, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Award className="h-12 w-12 text-accent" />
                      <div>
                        <h3 className="text-xl font-semibold">{cert.name}</h3>
                        <p className="text-muted-foreground">{cert.description}</p>
                      </div>
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-accent text-accent-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para Experimentar la Diferencia?</h2>
            <p className="text-xl mb-8 opacity-90">
              Únete a miles de clientes satisfechos que confían en AutoTaller Pro para el cuidado de sus vehículos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/agendar">Agendar Cita Ahora</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-accent bg-transparent"
                asChild
              >
                <Link href="/contacto">Contactar Equipo</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
