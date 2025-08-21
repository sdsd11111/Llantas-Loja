"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, Truck, Shield, RotateCcw, Star, MapPin } from "lucide-react"

export default function EnviosPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [shippingForm, setShippingForm] = useState({
    city: "",
    postalCode: "",
  })

  const heroImage = "/Images/Servicios/envios/Hero.jpg"

  const policies = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Envíos Seguros",
      features: ["Gratis en Loja", "Nacional: $10-20", "Empaque reforzado"],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Garantías Extendidas",
      features: ["Hasta 5 años en marcas premium", "Cobertura por desgaste anormal", "Soporte local"],
    },
    {
      icon: <RotateCcw className="w-8 h-8" />,
      title: "Devoluciones Fáciles",
      features: ["30 días", "Proceso vía WhatsApp", "Sin costos adicionales"],
    },
  ]

  const testimonials = [
    {
      name: "María T.",
      text: "Llegó en 2 días a Guayaquil",
      rating: 5,
      city: "Guayaquil",
    },
    {
      name: "Carlos M.",
      text: "Excelente empaque y tracking preciso",
      rating: 5,
      city: "Quito",
    },
    {
      name: "Ana L.",
      text: "Servicio rápido y confiable",
      rating: 5,
      city: "Cuenca",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const handleShippingCalculation = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate shipping calculation
    alert(`Costo estimado para ${shippingForm.city}: $15 - Tiempo estimado: 48 horas`)
  }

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
              alt="Servicio de Envíos a Todo Ecuador"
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
                Envíos a Todo Ecuador
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Rápidos, seguros y con seguimiento en tiempo real. Llegamos a todas las provincias del país.
              </p>
              <a href="#mapa">
                <Button className="bg-accent hover:bg-primary text-accent-foreground text-lg px-8 py-4">
                  Ver Rutas
                </Button>
              </a>
            </div>
          </div>

        </section>

        {/* Políticas en Cards */}

        {/* Políticas en Cards */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">
              Envíos y Garantías de Llantas en Ecuador
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {policies.map((policy, index) => (
                <Card key={index} className="fade-in hover-zoom cursor-pointer border-2 border-foreground">
                  <CardContent className="p-8 text-center">
                    <div className="text-primary mb-6 flex justify-center">{policy.icon}</div>
                    <h3 className="font-serif font-bold text-xl mb-4">{policy.title}</h3>
                    <ul className="space-y-2">
                      {policy.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center justify-center">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios Slider */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">Testimonios de Envíos</h2>
            <div className="max-w-4xl mx-auto">
              <div className="relative overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                >
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="w-full flex-shrink-0">
                      <Card className="mx-4 border-2 border-foreground">
                        <CardContent className="p-8 text-center">
                          <div className="flex justify-center mb-6">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                            ))}
                          </div>
                          <p className="text-lg text-card-foreground mb-4 italic">"{testimonial.text}"</p>
                          <p className="font-semibold text-primary text-lg">- {testimonial.name}</p>
                          <div className="flex items-center justify-center mt-2 text-muted-foreground">
                            <MapPin className="w-4 h-4 mr-1" />
                            <span>{testimonial.city}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calculadora de Envío */}
        <section className="py-20 bg-foreground">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16 text-background">
              Calculadora de Envío
            </h2>
            <div className="max-w-md mx-auto">
              <Card className="bg-background">
                <CardContent className="p-8">
                  <form onSubmit={handleShippingCalculation} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Ciudad de destino</label>
                      <Input
                        placeholder="Ej: Quito, Guayaquil, Cuenca"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Código postal (opcional)</label>
                      <Input
                        placeholder="Ej: 170150"
                        value={shippingForm.postalCode}
                        onChange={(e) => setShippingForm({ ...shippingForm, postalCode: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-accent hover:bg-primary text-accent-foreground">
                      Calcular Costo
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Mapa de Cobertura */}
        <section id="mapa" className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-8">Nuestra Ubicación</h2>
            <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
              Visítanos en nuestra tienda en Loja o contáctanos para coordinar tu envío a cualquier parte del país.
            </p>
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497.5125038678887!2d-79.20583869667779!3d-3.9998543468799452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91cb38003a2dab4f%3A0x6df48c512a35728f!2sCalle%20Juan%20Jose%20Pe%C3%B1a%2C%20Loja!5e0!3m2!1ses!2sec!4v1755797171294!5m2!1ses!2sec" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Parallax */}
        <section
          className="py-32 parallax relative"
          style={{
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=camión carretera Ecuador envíos)",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative container mx-auto px-4 text-center">
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-black mb-8">
              ¡Envíos a todo Ecuador con garantía!
            </h2>
            <p className="text-xl text-black mb-10 max-w-2xl mx-auto">
              Recibe tus llantas en la puerta de tu casa con total seguridad.
            </p>
            <Button
              onClick={() => window.open(whatsappUrl, "_blank")}
              className="bg-accent hover:bg-primary text-accent-foreground text-lg px-10 py-4"
            >
              <MessageCircle className="w-6 h-6 mr-3" />
              Cotizar Envío
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
