"use client"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, MessageCircle } from "lucide-react"

export default function ProductosPage() {
  const [activeTab, setActiveTab] = useState("marca")

  const productos = [
    {
      id: 1,
      marca: "Bridgestone",
      modelo: "Turanza T005",
      tamaño: "195/65R15",
      tipo: "Sedán",
      precio: 99,
      rating: 4.5,
      imagen: "/Images/Productos/1.jpg",
      oferta: false,
    },
    {
      id: 2,
      marca: "Michelin",
      modelo: "Primacy 4",
      tamaño: "205/55R17",
      tipo: "SUV",
      precio: 120,
      rating: 4.8,
      imagen: "/Images/Productos/2.jpg",
      oferta: true,
      precioOriginal: 140,
    },
    {
      id: 3,
      marca: "Continental",
      modelo: "PremiumContact 6",
      tamaño: "225/45R18",
      tipo: "Deportivo",
      precio: 150,
      rating: 4.6,
      imagen: "/Images/Productos/3.jpg",
      oferta: false,
    },
    {
      id: 4,
      marca: "General Tire",
      modelo: "Altimax RT43",
      tamaño: "185/60R14",
      tipo: "Económico",
      precio: 75,
      rating: 4.2,
      imagen: "/Images/Productos/4.jpg",
      oferta: false,
    },
    {
      id: 5,
      marca: "Aeolus",
      modelo: "PrecisionAce AH03",
      tamaño: "215/60R16",
      tipo: "SUV",
      precio: 85,
      rating: 4.0,
      imagen: "/Images/Productos/5.jpg",
      oferta: true,
      precioOriginal: 95,
    },
    {
      id: 6,
      marca: "Bridgestone",
      modelo: "Dueler H/T 684",
      tamaño: "235/65R17",
      tipo: "SUV",
      precio: 135,
      rating: 4.4,
      imagen: "/Images/Productos/6.jpg",
      oferta: false,
    },
    {
      id: 7,
      marca: "Michelin",
      modelo: "Pilot Sport 4S",
      tamaño: "245/40R19",
      tipo: "Deportivo",
      precio: 180,
      rating: 4.9,
      imagen: "/Images/Productos/7.jpg",
      oferta: false,
    },
    {
      id: 8,
      marca: "Continental",
      modelo: "VikingContact 7",
      tamaño: "205/55R16",
      tipo: "Invierno",
      precio: 110,
      rating: 4.7,
      imagen: "/Images/Productos/8.jpg",
      oferta: true,
      precioOriginal: 130,
    },
  ]

  const ofertas = productos.filter((p) => p.oferta)

  const whatsappUrl = (producto: any) =>
    `https://wa.me/+593963410409?text=Cotización%20Llantas%20Loja%20-%20${producto.marca}%20${producto.modelo}%20${producto.tamaño}`

  const ProductCard = ({ producto }: { producto: any }) => (
    <Card className="hover-zoom fade-in">
      <CardContent className="p-4">
        {producto.oferta && (
          <div className="bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
            OFERTA
          </div>
        )}
        <div className="relative w-full h-48 mb-4">
          <Image
            src={producto.imagen}
            alt={`${producto.marca} ${producto.modelo}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <h3 className="font-serif font-bold text-lg mb-1">
          {producto.marca} {producto.tamaño}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{producto.modelo}</p>
        <div className="flex items-center mb-3">
          <div className="flex mr-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(producto.rating) ? "fill-primary text-primary" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({producto.rating})</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div>
            {producto.oferta && (
              <span className="text-sm text-muted-foreground line-through mr-2">${producto.precioOriginal}</span>
            )}
            <span className="text-2xl font-bold text-primary">${producto.precio}</span>
          </div>
        </div>
        <Button
          onClick={() => window.open(whatsappUrl(producto), "_blank")}
          className="w-full bg-accent hover:bg-primary text-accent-foreground"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Cotizar vía WhatsApp
        </Button>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-serif font-bold text-4xl mb-4">Catálogo de Llantas – Llantas Loja, Loja Ecuador</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explora las mejores llantas en Llantas Loja: Bridgestone, Michelin, Continental, diseñadas para las
              carreteras de Loja. Filtros fáciles y cotizaciones vía WhatsApp te esperan. ¡Aprovecha descuentos y elige
              tu llanta ideal hoy!
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="marca">Por Marca</TabsTrigger>
              <TabsTrigger value="tipo">Por Tipo</TabsTrigger>
              <TabsTrigger value="tamaño">Por Tamaño</TabsTrigger>
            </TabsList>

            <TabsContent value="marca">
              <div className="space-y-8">
                {["Bridgestone", "Michelin", "Continental", "General Tire", "Aeolus"].map((marca) => (
                  <div key={marca}>
                    <h2 className="font-serif font-bold text-2xl mb-4">{marca}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {productos
                        .filter((p) => p.marca === marca)
                        .map((producto) => (
                          <ProductCard key={producto.id} producto={producto} />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tipo">
              <div className="space-y-8">
                {["Sedán", "SUV", "Deportivo", "Económico"].map((tipo) => (
                  <div key={tipo}>
                    <h2 className="font-serif font-bold text-2xl mb-4">{tipo}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {productos
                        .filter((p) => p.tipo === tipo)
                        .map((producto) => (
                          <ProductCard key={producto.id} producto={producto} />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tamaño">
              <div className="space-y-8">
                {["R14", "R15", "R16", "R17", "R18"].map((rin) => (
                  <div key={rin}>
                    <h2 className="font-serif font-bold text-2xl mb-4">Rin {rin}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {productos
                        .filter((p) => p.tamaño.includes(rin))
                        .map((producto) => (
                          <ProductCard key={producto.id} producto={producto} />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Ofertas Section */}
          {ofertas.length > 0 && (
            <section className="mt-16">
              <h2 className="font-serif font-bold text-3xl text-center mb-8">Ofertas Especiales</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {ofertas.map((producto) => (
                  <ProductCard key={producto.id} producto={producto} />
                ))}
              </div>
            </section>
          )}

          {/* CTA Section */}
          <section className="mt-16 text-center bg-muted rounded-lg p-8">
            <h2 className="font-serif font-bold text-2xl mb-4">¿No encuentras lo que buscas?</h2>
            <p className="text-muted-foreground mb-6">
              Contáctanos y te ayudaremos a encontrar la llanta perfecta para tu vehículo.
            </p>
            <Button
              onClick={() =>
                window.open(
                  `https://wa.me/+593963410409?text=Cotización%20Llantas%20Loja%20-%20Necesito%20ayuda%20para%20encontrar%20llantas`,
                  "_blank",
                )
              }
              className="bg-accent hover:bg-primary text-accent-foreground"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Cotizar Ahora
            </Button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
