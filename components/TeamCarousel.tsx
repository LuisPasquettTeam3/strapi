"use client"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import { Card, CardContent } from "@/components/ui/card" // Es bueno importar las cards si las usas

export default function TeamCarousel({ teamMembers }: { teamMembers: any[] }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <Slider {...settings}>
      {teamMembers.map((member, index) => (
        <div key={index} className="px-4"> {/* Agrega un padding horizontal para que no se pegue en los bordes */}
          <Card className="flex flex-col items-center justify-center p-8 text-center">
            <img
              src={member.image}
              alt={member.name}
              className="rounded-full w-40 h-40 object-cover mb-4" // Se ve mejor si la imagen es circular para un miembro de equipo
            />
            <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
            <p className="text-accent font-medium mb-2">{member.position}</p>
            <span className="mb-2 font-bold text-muted-foreground">{member.experience}</span>
            <p className="text-sm text-muted-foreground">{member.specialization}</p>
          </Card>
        </div>
      ))}
    </Slider>
  )
}