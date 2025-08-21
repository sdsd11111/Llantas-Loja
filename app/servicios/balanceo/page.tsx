"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ChevronLeft, ChevronRight, MessageCircle, CheckCircle, Zap, Target } from "lucide-react"

export default function BalanceoPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroImage = "/Images/Servicios/Balanceo/Hero.jpg"

  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Balanceo Preciso",
      features: ["Elimina vibraciones", "Confort superior", "Menos de 20 min"],
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Alineación Láser",
      features: ["Ajuste exacto", "Reduce desgaste", "Compatible con 4x4"],
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Paquetes Combinados",
      features: ["Con instalación: $20", "Garantía de 6 meses", "Cotiza hoy"],
    },
  ]

  const beforeAfterImages = [
    {
      title: "Sin alineación",
      image: "/Images/Servicios/Balanceo/1.jpg",
    },
    {
      title: "Resultado profesional",
      image: "/Images/Servicios/Balanceo/2.jpg",
    },
    {
      title: "Antes del balanceo",
      image: "/Images/Servicios/Balanceo/3.jpg",
    },
    {
      title: "Después del balanceo",
      image: "/Images/Servicios/Balanceo/4.jpg",
    },
  ]

  // Removed auto-sliding since we're using a single hero image now

  const whatsappUrl = `https://wa.me/+593963410409?text=Cotización%20Llantas%20Loja`

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={heroImage}
              alt="Servicio de balanceo y alineación"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl px-4">
              <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6">
                Balanceo y Alineación Profesional
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Elimina vibraciones, mejora el rendimiento y prolonga la vida de tus llantas con nuestro servicio
                especializado.
              </p>
              <a href="#before-after">
                <Button className="bg-accent hover:bg-primary text-accent-foreground text-lg px-8 py-4">
                  Ver Resultados
                </Button>
              </a>
            </div>
          </div>

          {/* Removed slider controls as we're using a single hero image */}
        </section>

        {/* Detalles en Cards */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">
              Beneficios del Balanceo y Alineación en Loja
            </h2>
            <div className="space-y-8">
              {services.map((service, index) => (
                <Card key={index} className="fade-in hover-zoom cursor-pointer border-2 border-foreground">
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                      <div className="text-primary flex-shrink-0">{service.icon}</div>
                      <div className="flex-1 text-center md:text-left">
                        <h3 className="font-serif font-bold text-2xl mb-4">{service.title}</h3>
                        <ul className="space-y-2">
                          {service.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center justify-center md:justify-start">
                              <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                              <span className="text-lg">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Antes/Después Galería */}
        <section id="before-after" className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">Antes y Después</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {beforeAfterImages.map((image, index) => (
                <Card
                  key={index}
                  className="fade-in hover-zoom cursor-pointer border-2 border-foreground overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="aspect-square overflow-hidden">
                      <div className="relative w-full h-64 rounded-lg overflow-hidden">
                        <Image
                          src={image.image}
                          alt={image.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-bold text-lg text-center">{image.title}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">Preguntas Frecuentes</h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-1" className="border-2 border-foreground rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-semibold">¿Cuánto dura el servicio?</AccordionTrigger>
                  <AccordionContent className="text-base">
                    Aproximadamente 30 minutos para el servicio completo de balanceo y alineación.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border-2 border-foreground rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-semibold">¿Es necesario para mi auto?</AccordionTrigger>
                  <AccordionContent className="text-base">
                    Sí, si notas vibraciones en el volante, desgaste irregular de las llantas o el vehículo se desvía
                    hacia un lado.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border-2 border-foreground rounded-lg px-6">
                  <AccordionTrigger className="text-lg font-semibold">¿Incluye garantía?</AccordionTrigger>
                  <AccordionContent className="text-base">
                    Sí, ofrecemos 6 meses de garantía por defectos de servicio.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Parallax */}
        <section
          className="py-32 parallax relative"
          style={{ backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=carretera Ecuador montañas)" }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative container mx-auto px-4 text-center">
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-black mb-8">
              ¡Agenda tu balanceo y alineación hoy!
            </h2>
            <p className="text-xl text-black mb-10 max-w-2xl mx-auto">
              Mejora el rendimiento de tu vehículo y ahorra en combustible.
            </p>
            <Button
              onClick={() => window.open(whatsappUrl, "_blank")}
              className="bg-accent hover:bg-primary text-accent-foreground text-lg px-10 py-4"
            >
              <MessageCircle className="w-6 h-6 mr-3" />
              Cotiza vía WhatsApp
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
