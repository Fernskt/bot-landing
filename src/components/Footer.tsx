import { Scissors } from 'lucide-react'

const WHATSAPP_NUMBER = '5491100000000'
const WHATSAPP_MSG = encodeURIComponent('Hola, quiero saber más sobre Barber Bot')

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#f97316] flex items-center justify-center">
              <Scissors className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-white">
              Barber<span className="text-[#f97316]">Bot</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-5 text-sm text-white/40">
            <a href="#features" className="hover:text-white/70 transition-colors">Funciones</a>
            <a href="#pricing" className="hover:text-white/70 transition-colors">Precios</a>
            <a href="#faq" className="hover:text-white/70 transition-colors">FAQ</a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors"
            >
              Contacto
            </a>
          </div>

          {/* Copyright */}
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Barber Bot. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
