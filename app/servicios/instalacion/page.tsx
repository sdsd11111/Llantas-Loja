"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, ChevronRight, CheckCircle, Clock, Users, Wrench } from "lucide-react"

export default function InstalacionPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    vehicle: "",
  })

  const processSlides = [
    {
      title: "Selecciona tus Llantas",
      description: "Explora nuestro catálogo y elige las llantas perfectas para tu vehículo",
      image: "/Images/Servicios/Instalacion/1.jpg",
    },
    {
      title: "Visita Nuestro Taller",
      description: "Ven a nuestras instalaciones en Loja con cita previa",
      image: "/Images/Servicios/Instalacion/2.jpg",
    },
    {
      title: "Instalación Rápida",
      description: "Nuestros técnicos instalan tus llantas en menos de 30 minutos",
      image: "/Images/Servicios/Instalacion/3.jpg",
    },
  ]

  const benefits = [
    {
      title: "Gratuita",
      items: ["Torque preciso según especificaciones", "Para todos los tipos de vehículos", "Sin costos ocultos"],
    },
    {
      title: "Técnicos Certificados",
      items: [
        "Experiencia con marcas Michelin y Bridgestone",
        "Herramientas modernas y calibradas",
        "Capacitación continua",
      ],
    },
    {
      title: "Tiempo Récord",
      items: ["Menos de 30 minutos por vehículo", "Sin esperas con cita previa", "Servicio express disponible"],
    },
  ]

  const faqs = [
    {
      question: "¿Cuánto dura la instalación?",
      answer:
        "La instalación completa toma menos de 30 minutos con cita previa. Para vehículos especiales o con modificaciones, puede tomar hasta 45 minutos.",
    },
    {
      question: "¿Qué incluye el servicio gratuito?",
      answer:
        "Incluye desmontaje de llantas viejas, montaje de llantas nuevas, balanceo básico, inflado a presión correcta y verificación de torque según especificaciones del fabricante.",
    },
    {
      question: "¿Necesito cita previa?",
      answer:
        "Recomendamos agendar cita para garantizar disponibilidad inmediata. También atendemos sin cita, pero puede haber tiempo de espera.",
    },
    {
      question: "¿Qué herramientas utilizan?",
      answer:
        "Utilizamos equipos profesionales calibrados, llaves de torque digitales, balanceadoras computarizadas y herramientas específicas para cada marca de vehículo.",
    },
    {
      question: "¿Ofrecen garantía en la instalación?",
      answer:
        "Sí, ofrecemos garantía de 30 días en la instalación. Si hay algún problema relacionado con nuestro trabajo, lo corregimos sin costo.",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Hola Llantas Loja, quiero solicitar instalación de llantas:%0ANombre: ${formData.name}%0ATeléfono: ${formData.phone}%0AVehículo: ${formData.vehicle}`
    window.open(`https://wa.me/+593XXXXXXXXX?text=${whatsappMessage}`, "_blank")
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/Images/Servicios/Instalacion/Hero.jpg"
              alt="Instalación profesional de llantas"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl px-4">
              <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6">Instalación Profesional Gratuita</h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Instalación experta sin costo adicional en Loja. Técnicos certificados y menos de 30 minutos.
              </p>
              <Button className="bg-accent hover:bg-primary text-accent-foreground text-lg px-8 py-4">
                Solicitar Instalación
              </Button>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          {/* Process Slider */}
          <section className="mb-16">
            <h2 className="font-serif font-bold text-3xl text-center mb-8">Nuestro Proceso</h2>
            <div className="relative max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-lg">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {processSlides.map((slide, index) => (
                    <div key={index} className="w-full flex-shrink-0">
                      <Card>
                        <CardContent className="p-8">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                              <h3 className="font-serif font-bold text-2xl mb-4">{slide.title}</h3>
                              <p className="text-muted-foreground text-lg">{slide.description}</p>
                            </div>
                            <div>
                              <div className="relative w-full h-64 rounded-lg overflow-hidden">
                                <Image
                                  src={slide.image}
                                  alt={slide.title}
                                  fill
                                  className="object-cover"
                                  sizes="(max-width: 768px) 100vw, 50vw"
                                />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Controls */}
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + processSlides.length) % processSlides.length)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground p-2 rounded-full hover:bg-secondary transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % processSlides.length)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground p-2 rounded-full hover:bg-secondary transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Slide Indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {processSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentSlide ? "bg-primary" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-16">
            <h2 className="font-serif font-bold text-3xl text-center mb-8">Beneficios de Nuestro Servicio</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="fade-in">
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      {index === 0 && <CheckCircle className="w-12 h-12 text-accent mx-auto" />}
                      {index === 1 && <Users className="w-12 h-12 text-accent mx-auto" />}
                      {index === 2 && <Clock className="w-12 h-12 text-accent mx-auto" />}
                    </div>
                    <h3 className="font-serif font-bold text-xl text-center mb-4">{benefit.title}</h3>
                    <ul className="space-y-2">
                      {benefit.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* FAQs Section */}
          <section className="mb-16">
            <h2 className="font-serif font-bold text-3xl text-center mb-8">Preguntas Frecuentes</h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible>
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-muted rounded-lg p-8">
            <h2 className="font-serif font-bold text-2xl mb-4">¿Listo para instalar tus llantas?</h2>
            <p className="text-muted-foreground mb-6">
              Agenda tu cita y disfruta de instalación profesional gratuita en Loja.
            </p>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-accent hover:bg-primary text-accent-foreground">
                  <Wrench className="w-4 h-4 mr-2" />
                  Solicitar Instalación
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-serif">Solicitar Instalación</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="vehicle">Vehículo (marca, modelo, año)</Label>
                    <Input
                      id="vehicle"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                      placeholder="Ej: Toyota Corolla 2020"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-primary text-accent-foreground">
                    Enviar Solicitud vía WhatsApp
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
