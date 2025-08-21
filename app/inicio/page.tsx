"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Star, MessageCircle, Wrench, Truck, Shield, Play } from "lucide-react"
import Link from "next/link"

export default function InicioPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [currentBrand, setCurrentBrand] = useState(0)
  const [currentService, setCurrentService] = useState(0)

  const heroSlides = [
    {
      image: "/Images/Inicio/Hero%201.jpg",
      title: "Llantas Premium desde $99 – Instalación Gratis",
      cta: "Ver Ofertas",
      link: "/productos",
    },
    {
      image: "/Images/Inicio/Hero%202.jpg",
      title: "Servicios Expertos en Loja",
      cta: "Más Info",
      link: "/servicios/instalacion",
    },
    {
      image: "/Images/Inicio/Hero%203.jpg",
      title: "Envíos a Todo Ecuador",
      cta: "Cotizar Envío",
      link: "/servicios/envios",
    },
  ]

  const services = [
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Instalación Profesional",
      description: "Gratis con compra",
      link: "/servicios/instalacion",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Balanceo y Alineación",
      description: "Ahorra hasta 30% en desgaste",
      link: "/servicios/balanceo",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Envíos Seguros",
      description: "Tracking en tiempo real",
      link: "/servicios/envios",
    },
  ]

  const testimonials = [
    {
      name: "Juan P.",
      text: "Servicio impecable en Loja – Juan P.",
      rating: 5,
    },
    {
      name: "María S.",
      text: "Instalación rápida y profesional. Muy recomendado para llantas en Loja.",
      rating: 5,
    },
    {
      name: "Carlos R.",
      text: "Excelente atención y precios justos. Mi vehículo nunca había rodado tan bien.",
      rating: 5,
    },
  ]

  const brands = [
    {
      name: "Bridgestone",
      description: "Durabilidad extrema",
      image: "/Images/Inicio/Bridgestone.jpg",
    },
    {
      name: "Michelin",
      description: "Comodidad superior",
      image: "/Images/Inicio/Michelin.jpg",
    },
    {
      name: "Continental",
      description: "Rendimiento óptimo",
      image: "/Images/Inicio/Continental.jpg",
    },
    {
      name: "Aeolus",
      description: "Opciones asequibles",
      image: "/Images/Inicio/Aeolus.jpg",
    },
  ]

  // Auto-scroll effects
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [testimonials.length])
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBrand((prev) => (prev + 1) % brands.length)
    }, 5000) // Change brand slide every 5 seconds
    return () => clearInterval(timer)
  }, [brands.length])

  const whatsappUrl = `https://wa.me/+593963410409?text=Cotización%20Llantas%20Loja`

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Hero Slider - Full Screen */}
        <section className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="w-full h-full relative">
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white max-w-4xl px-4">
                    <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6">
                      Llantas Loja – Tu Mejor Opción en Loja, Ecuador
                    </h1>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                      Llantas de marcas confiables con instalación gratuita y envíos rápidos. ¡Cotiza ahora vía
                      WhatsApp!
                    </p>
                    <div className="gradient-text-orange text-2xl md:text-4xl font-bold mb-8">{slide.title}</div>
                    <Link href={slide.link}>
                      <Button className="bg-accent hover:bg-primary text-accent-foreground text-lg px-8 py-4">
                        {slide.cta}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Slider Controls */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-4 h-4 rounded-full transition-colors ${
                  index === currentSlide ? "bg-primary" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">Nuestros Servicios</h2>
            <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="fade-in hover-zoom cursor-pointer group border-2 border-foreground">
                  <CardContent className="p-8 text-center">
                    <div className="text-primary mb-6 flex justify-center group-hover:text-secondary transition-colors">
                      {service.icon}
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 gradient-text-orange font-medium text-lg">
                      {service.description}
                    </p>
                    <Link href={service.link}>
                      <Button className="bg-accent hover:bg-primary text-accent-foreground">Más Info</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="md:hidden relative">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentService * 100}%)` }}
                >
                  {services.map((service, index) => (
                    <div key={index} className="w-full flex-shrink-0 px-4">
                      <Card className="fade-in hover-zoom cursor-pointer group border-2 border-foreground">
                        <CardContent className="p-8 text-center">
                          <div className="text-primary mb-6 flex justify-center group-hover:text-secondary transition-colors">
                            {service.icon}
                          </div>
                          <h3 className="font-serif font-bold text-xl mb-4">{service.title}</h3>
                          <p className="text-muted-foreground mb-6 gradient-text-orange font-medium text-lg">
                            {service.description}
                          </p>
                          <Link href={service.link}>
                            <Button className="bg-accent hover:bg-primary text-accent-foreground">Más Info</Button>
                          </Link>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setCurrentService((prev) => (prev - 1 + services.length) % services.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentService((prev) => (prev + 1) % services.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="flex justify-center mt-4 space-x-2">
                {services.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentService(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentService ? "bg-primary" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Slider */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">
              Lo Que Dicen Nuestros Clientes
            </h2>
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
                          <p className="text-lg text-card-foreground mb-6 italic">"{testimonial.text}"</p>
                          <p className="font-semibold text-primary text-lg">- {testimonial.name}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marcas Populares - Auto-scrolling Carousel */}
        <section className="py-20 bg-muted overflow-hidden">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">Marcas Populares</h2>
            
            {/* Desktop Auto-scrolling Carousel */}
            <div className="hidden md:block relative h-[400px] mb-12">
              <div className="absolute left-0 top-0 right-0 bottom-0 flex items-center">
                <div className="relative w-full h-full">
                  {[...brands, ...brands].map((brand, index) => (
                    <div 
                      key={index} 
                      className="absolute w-1/4 px-4 transition-all duration-1000 ease-in-out"
                      style={{
                        left: `${(index * 25) - (currentBrand * 25)}%`,
                        transform: `scale(${index % brands.length === currentBrand % brands.length ? '1.05' : '0.9'})`,
                        zIndex: index % brands.length === currentBrand % brands.length ? 10 : 1,
                        opacity: index % brands.length === currentBrand % brands.length ? 1 : 0.7,
                        transition: 'all 0.5s ease-in-out',
                      }}
                    >
                      <Card className="h-[350px] flex flex-col cursor-pointer border-2 border-foreground hover:shadow-xl transition-all duration-300">
                        <CardContent className="flex-1 flex flex-col p-6 text-center">
                          <div className="flex-1 flex items-center justify-center mb-4">
                            <img
                              src={brand.image || "/placeholder.svg"}
                              alt={brand.name}
                              className="w-full h-40 object-contain"
                            />
                          </div>
                          <h3 className="font-serif font-bold text-xl mb-2">{brand.name}</h3>
                          <p className="text-muted-foreground">{brand.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Navigation Arrows */}
              <button
                onClick={() => setCurrentBrand((prev) => (prev - 1 + brands.length) % brands.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors z-20"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={() => setCurrentBrand((prev) => (prev + 1) % brands.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors z-20"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden relative mb-12 h-[400px]">
              <div className="absolute inset-0 flex items-center">
                <div className="relative w-full h-full">
                  {brands.map((brand, index) => (
                    <div 
                      key={index} 
                      className={`absolute w-full px-4 transition-all duration-500 ease-in-out ${index === currentBrand ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                      style={{
                        transform: `translateX(${(index - currentBrand) * 100}%)`,
                      }}
                    >
                      <Card className="h-[350px] flex flex-col cursor-pointer border-2 border-foreground">
                        <CardContent className="flex-1 flex flex-col p-6 text-center">
                          <div className="flex-1 flex items-center justify-center mb-4">
                            <img
                              src={brand.image || "/placeholder.svg"}
                              alt={brand.name}
                              className="w-full h-40 object-contain"
                            />
                          </div>
                          <h3 className="font-serif font-bold text-xl mb-2">{brand.name}</h3>
                          <p className="text-muted-foreground">{brand.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Mobile Navigation Arrows */}
              <button
                onClick={() => setCurrentBrand((prev) => (prev - 1 + brands.length) % brands.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setCurrentBrand((prev) => (prev + 1) % brands.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              
              {/* Indicators */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {brands.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentBrand(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${index === currentBrand % brands.length ? 'bg-primary' : 'bg-gray-300'}`}
                    aria-label={`Ir a la marca ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            
            <div className="text-center mt-8">
              <Link href="/productos">
                <Button className="bg-accent hover:bg-primary text-accent-foreground text-lg px-8 py-3">
                  Explorar Productos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Video Promocional */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-16">Conoce Nuestro Taller</h2>
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/jfwf8bcD2Ew"
                  title="Video promocional de Llantas Loja"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Parallax Section */}
        <section
          className="py-32 parallax relative"
          style={{
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=carretera lojana montañas atardecer)",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative container mx-auto px-4 text-center">
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-black mb-8">
              ¡No esperes más! Contacta a Llantas Loja
            </h2>
            <p className="text-xl text-black mb-10 max-w-2xl mx-auto">
              Obtén tu cotización instantánea y aprovecha nuestras ofertas exclusivas.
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
