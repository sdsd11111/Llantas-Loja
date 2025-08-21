"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Hola Llantas Loja:%0ANombre: ${formData.name}%0AEmail: ${formData.email}%0ATeléfono: ${formData.phone}%0AMensaje: ${formData.message}`
    window.open(`https://wa.me/+593963410409?text=${whatsappMessage}`, "_blank")
  }

  const whatsappUrl = `https://wa.me/+593963410409?text=Hola%20Llantas%20Loja,%20me%20interesa%20cotizar%20llantas`

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="font-serif font-bold text-4xl mb-4">Contáctanos – Llantas Loja</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Estamos aquí para ayudarte con todas tus necesidades de llantas en Loja, Ecuador. Contáctanos para
              cotizaciones, servicios o cualquier consulta.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-serif font-bold text-2xl mb-6">Envíanos un Mensaje</h2>

                  {/* WhatsApp Button */}
                  <Button
                    onClick={() => window.open(whatsappUrl, "_blank")}
                    className="w-full mb-6 bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Cotiza vía WhatsApp
                  </Button>

                  <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">O completa el formulario</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nombre completo *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Teléfono *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Mensaje *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        placeholder="Cuéntanos qué necesitas: tipo de llantas, servicios, presupuesto, etc."
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-secondary text-primary-foreground">
                      Enviar Mensaje vía WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              {/* Contact Information */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="font-serif font-bold text-2xl mb-6">Información de Contacto</h2>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Dirección</h3>
                        <p className="text-muted-foreground">Loja, Ecuador</p>
                        <a
                          href="https://maps.app.goo.gl/phoT2MMpcG9tY9NJ7"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm"
                        >
                          Ver en Google Maps
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Teléfono</h3>
                        <p className="text-muted-foreground">+593 XXX XXX XXX</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Mail className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-muted-foreground">info@llantasloja.com</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold">Horarios de Atención</h3>
                        <div className="text-muted-foreground text-sm">
                          <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
                          <p>Sábados: 8:00 AM - 4:00 PM</p>
                          <p>Domingos: Cerrado</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map */}
              <Card>
                <CardContent className="p-0">
                  <div className="aspect-video w-full">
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
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <section className="mt-16 text-center bg-muted rounded-lg p-8">
            <h2 className="font-serif font-bold text-2xl mb-4">¿Necesitas una cotización rápida?</h2>
            <p className="text-muted-foreground mb-6">
              Obtén tu presupuesto al instante a través de WhatsApp. Nuestro equipo te responderá en minutos.
            </p>
            <Button
              onClick={() => window.open(whatsappUrl, "_blank")}
              className="bg-accent hover:bg-primary text-accent-foreground"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Cotiza vía WhatsApp
            </Button>
          </section>
        </div>
      </main>

      <Footer className="mt-auto" />
    </div>
  )
}
