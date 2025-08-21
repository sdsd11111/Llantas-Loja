"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, User, Clock, MessageSquare } from "lucide-react"

export default function BlogPage() {
  const [email, setEmail] = useState("")

  const blogPosts = [
    {
      id: 1,
      title: "Cómo Elegir Llantas para Carreteras de Loja",
      summary: "Descubre qué llantas resisten el clima y terreno de Loja. Publicado el 15/08/2025.",
      image: "/Images/Blog/1.jpg",
      author: "Equipo Llantas Loja",
      readTime: "5 min",
      comments: 3,
      date: "15/08/2025",
      slug: "como-elegir-llantas",
    },
    {
      id: 2,
      title: "Mantenimiento Básico de Llantas",
      summary: "Aprende a alargar la vida de tus llantas con estos sencillos pasos. Publicado el 10/08/2025.",
      image: "/Images/Blog/2.jpg",
      author: "Ana M.",
      readTime: "4 min",
      comments: 2,
      date: "10/08/2025",
      slug: "mantenimiento-llantas",
    },
    {
      id: 3,
      title: "Ofertas del Mes Agosto 2025",
      summary: "Aprovecha descuentos en Bridgestone y Michelin hasta el 31/08/2025. Publicado el 01/08/2025.",
      image: "/Images/Blog/3.jpg",
      author: "Pedro L.",
      readTime: "3 min",
      comments: 5,
      date: "01/08/2025",
      slug: "ofertas-agosto",
    },
    {
      id: 4,
      title: "Guía para Balanceo y Alineación",
      summary: "Entiende por qué este servicio es clave para tu seguridad. Publicado el 20/08/2025.",
      image: "/Images/Blog/4.jpg",
      author: "Juan P.",
      readTime: "6 min",
      comments: 1,
      date: "20/08/2025",
      slug: "balanceo-alineacion",
    },
  ]

  const whatsappUrl = `https://wa.me/+593963410409?text=Cotización%20Llantas%20Loja`

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de suscripción
    alert("¡Gracias por suscribirte al blog de Llantas Loja!")
    setEmail("")
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow py-20">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="font-serif font-bold text-4xl md:text-5xl mb-6">
              Blog de Llantas Loja – Consejos y Noticias para Tu Vehículo en Loja, Ecuador
            </h1>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Explora el Blog de Llantas Loja, tu fuente de conocimiento para mantener tus llantas en óptimas
              condiciones. Desde consejos para las carreteras de Loja hasta las últimas tendencias en marcas como
              Bridgestone y Michelin, aquí encuentras todo para rodar con seguridad. ¡Lee, aprende y cotiza tus llantas
              hoy vía WhatsApp!
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="lg:w-2/3">
              <h2 className="font-serif font-bold text-3xl mb-8">Últimos Artículos de Llantas Loja</h2>

              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {blogPosts.map((post, index) => (
                  <Card key={post.id} className="fade-in hover-zoom cursor-pointer border-2 border-foreground group">
                    <CardContent className="p-0">
                      <div className="aspect-video relative overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif font-bold text-xl mb-3 text-foreground">{post.title}</h3>
                        <p className="text-muted-foreground mb-4">{post.summary}</p>

                        {/* Meta Information */}
                        <div className="flex items-center text-sm text-muted-foreground mb-4 space-x-4">
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            {post.author}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {post.readTime} de lectura
                          </div>
                          <div className="flex items-center">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            {post.comments} comentarios
                          </div>
                        </div>

                        <Button className="bg-accent hover:bg-primary text-accent-foreground">Leer Artículo</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center">
                <Button className="bg-foreground hover:bg-muted-foreground text-background px-8 py-3">
                  Cargar Más Artículos
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                <Card className="bg-foreground text-background border-2 border-foreground">
                  <CardContent className="p-8">
                    <h3 className="font-serif font-bold text-2xl mb-4 gradient-text-orange">¡Suscríbete al Blog!</h3>
                    <p className="text-background/90 mb-6">Recibe consejos y ofertas exclusivas en tu inbox.</p>

                    <form onSubmit={handleSubscribe} className="space-y-4">
                      <Input
                        type="email"
                        placeholder="Tu email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="bg-background text-foreground border-background"
                      />
                      <Button type="submit" className="w-full bg-accent hover:bg-primary text-accent-foreground">
                        Suscribirse
                      </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-background/20">
                      <Button
                        onClick={() => window.open(whatsappUrl, "_blank")}
                        className="w-full bg-accent hover:bg-primary text-accent-foreground"
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Cotiza Artículos
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer className="mt-auto" />
    </div>
  )
}
