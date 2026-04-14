import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  MessageCircle,
  Bell,
  LayoutDashboard,
  Users,
  Clock,
  Star,
} from 'lucide-react'

const features = [
  {
    icon: MessageCircle,
    color: '#25d366',
    bg: 'rgba(37,211,102,0.1)',
    title: 'Bot de WhatsApp',
    benefit: 'Tu barbería atiende reservas las 24 horas',
    desc: 'El bot guía al cliente paso a paso: elige servicio, barbero, día y hora. Puede cancelar o reprogramar sin que vos hagas nada. Todo desde el mismo WhatsApp que ya usan.',
  },
  {
    icon: Bell,
    color: '#f97316',
    bg: 'rgba(249,115,22,0.1)',
    title: 'Recordatorios automáticos',
    benefit: 'Menos ausencias, más plata en el bolsillo',
    desc: 'El sistema manda recordatorio 24 horas antes y 2 horas antes del turno. Los clientes confirman, cancelan o reprograman solos. Vos no hacés nada.',
  },
  {
    icon: LayoutDashboard,
    color: '#818cf8',
    bg: 'rgba(129,140,248,0.1)',
    title: 'Panel de administración',
    benefit: 'Todo tu negocio en una pantalla',
    desc: 'Desde el panel ves los turnos del día, creás o cancelás citas, manejás los barberos y configurás los horarios. Sin papeles ni apuntes.',
  },
  {
    icon: Users,
    color: '#38bdf8',
    bg: 'rgba(56,189,248,0.1)',
    title: 'Historial de clientes',
    benefit: 'Conocés mejor a tus clientes que ellos mismos',
    desc: 'Cada cliente tiene su historial: cuántas veces vino, qué servicio pide, a qué barbero prefiere. Podés agregar notas internas que solo ves vos.',
  },
  {
    icon: Clock,
    color: '#fb7185',
    bg: 'rgba(251,113,133,0.1)',
    title: 'Lista de espera inteligente',
    benefit: 'No perdés clientes por falta de turnos',
    desc: 'Si no hay turnos disponibles, el cliente se anota en lista de espera. Cuando se libera un turno, el bot lo avisa automáticamente y le ofrece la hora.',
  },
  {
    icon: Star,
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.1)',
    title: 'Feedback automático',
    benefit: 'Sabés qué tan bien trabajan tus barberos',
    desc: 'Después del turno, el bot pide una calificación. Ves el promedio por barbero y por servicio. Información real para tomar mejores decisiones.',
  },
]

export default function Features() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="features" ref={ref} className="py-24 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            Funciones
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Todo lo que necesita tu barbería,
            <br />
            <span className="text-white/40">en un solo sistema</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Cada función está pensada para que trabajes menos y ganes más. Sin configuraciones raras ni manuales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-[#111111] border border-white/5 rounded-2xl p-6 hover:border-white/10 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ background: feat.bg }}
                >
                  <Icon className="w-6 h-6" style={{ color: feat.color }} />
                </div>

                {/* Content */}
                <h3 className="font-bold text-white text-base mb-1">{feat.title}</h3>
                <p className="text-sm font-semibold mb-2" style={{ color: feat.color }}>
                  {feat.benefit}
                </p>
                <p className="text-white/50 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
