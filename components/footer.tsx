import Link from "next/link"
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react"

interface FooterProps {
  className?: string;
}

export function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`bg-foreground text-background ${className}`}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sobre Nosotros */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Sobre Nosotros</h3>
            <p className="text-sm text-gray-300 mb-4">
              Llantas Loja es tu aliado confiable en movilidad. Ofrecemos llantas premium y servicios especializados en
              Loja, Ecuador.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/servicios/instalacion" className="text-gray-300 hover:text-primary transition-colors">
                  Instalación de Llantas
                </Link>
              </li>
              <li>
                <Link href="/servicios/balanceo" className="text-gray-300 hover:text-primary transition-colors">
                  Balanceo y Alineación
                </Link>
              </li>
              <li>
                <Link href="/servicios/envios" className="text-gray-300 hover:text-primary transition-colors">
                  Envíos y Garantías
                </Link>
              </li>
            </ul>
          </div>

          {/* Productos */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Productos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/productos" className="text-gray-300 hover:text-primary transition-colors">
                  Bridgestone
                </Link>
              </li>
              <li>
                <Link href="/productos" className="text-gray-300 hover:text-primary transition-colors">
                  Michelin
                </Link>
              </li>
              <li>
                <Link href="/productos" className="text-gray-300 hover:text-primary transition-colors">
                  Continental
                </Link>
              </li>
              <li>
                <Link href="/productos" className="text-gray-300 hover:text-primary transition-colors">
                  General Tire
                </Link>
              </li>
              <li>
                <Link href="/productos" className="text-gray-300 hover:text-primary transition-colors">
                  Aeolus
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Contacto</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <Link
                  href="https://maps.app.goo.gl/phoT2MMpcG9tY9NJ7"
                  target="_blank"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Loja, Ecuador
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-gray-300">+593 963 410 409</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-gray-300">info@llantasloja.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; 2025 Llantas Loja. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
