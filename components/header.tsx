"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { ContactModal } from "./contact-modal"

export function Header() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const navigation = [
    { name: "Inicio", href: "/inicio" },
    {
      name: "Servicios",
      href: "#",
      submenu: [
        { name: "Instalación de Llantas", href: "/servicios/instalacion" },
        { name: "Balanceo y Alineación", href: "/servicios/balanceo" },
        { name: "Envíos y Garantías", href: "/servicios/envios" },
      ],
    },
    { name: "Productos", href: "/productos" },
    { name: "Blog", href: "/blog" },
    { name: "Contáctanos", href: "/contacto" },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/inicio" className="flex items-center space-x-2">
              <div className="w-12 h-12 relative">
                <img 
                  src="/Images/Logo.jpg" 
                  alt="Llantas Loja Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif font-bold text-xl text-foreground">Llantas Loja</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8 ml-auto">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.href === "#" ? (
                    <span className="text-foreground hover:text-primary transition-colors font-medium cursor-pointer">
                      {item.name}
                    </span>
                  ) : (
                    <Link href={item.href} className="text-foreground hover:text-primary transition-colors font-medium">
                      {item.name}
                    </Link>
                  )}
                  {item.submenu && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-card border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-2">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.name}
                            href={subitem.href}
                            className="block px-4 py-2 text-sm text-card-foreground hover:bg-muted transition-colors"
                          >
                            {subitem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px]">
                <div className="flex flex-col h-full py-6">
                  <nav className="space-y-4">
                    {navigation.slice(0, navigation.findIndex(item => item.name === "Contáctanos") + 1).map((item) => (
                      <div key={item.name} className="border-b border-border/40 pb-3 last:border-0 last:pb-0">
                        {item.href === "#" ? (
                          <span className="block text-lg font-medium text-foreground px-4 py-2">
                            {item.name}
                          </span>
                        ) : (
                          <Link
                            href={item.href}
                            className="block text-lg font-medium text-foreground hover:text-primary transition-colors px-4 py-3 rounded-md hover:bg-accent/10"
                            onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))}
                          >
                            {item.name}
                          </Link>
                        )}
                        {item.submenu && (
                          <div className="mt-1 space-y-1">
                            {item.submenu.map((subitem) => (
                              <Link
                                key={subitem.name}
                                href={subitem.href}
                                className="block text-base text-muted-foreground hover:text-primary transition-colors px-6 py-2 rounded-md hover:bg-accent/5"
                                onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))}
                              >
                                {subitem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  )
}
