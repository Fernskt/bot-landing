import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    number: '01',
    title: 'Tu cliente escribe por WhatsApp',
    desc: 'Escribe "Hola" y el bot lo guía solo: elige el servicio, el barbero, el día y el horario. Sin llamadas. Sin que vos intervengas.',
    color: '#f97316',
  },
  {
    number: '02',
    title: 'El turno queda confirmado automáticamente',
    desc: 'El sistema reserva el slot, guarda los datos del cliente y le manda confirmación al instante. Todo en menos de 2 minutos.',
    color: '#f97316',
  },
  {
    number: '03',
    title: 'Recordatorios automáticos, cero ausencias',
    desc: 'El cliente recibe un recordatorio 24 horas antes y otro 2 horas antes. Si no puede, cancela solo y el turno queda libre.',
    color: '#f97316',
  },
  {
    number: '04',
    title: 'Vos ves todo desde el panel',
    desc: 'Entrás al panel web, ves los turnos del día, el historial de clientes, las calificaciones y todo lo que necesitás. Desde el celu o la PC.',
    color: '#f97316',
  },
]

export default function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-[#111111]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            La solución
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Así funciona Barber Bot
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No necesitás saber de tecnología. No necesitás cambiar nada en tu negocio.
            Solo empezás a recibir menos mensajes y más clientes.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#f97316]/50 via-[#f97316]/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex gap-6 items-start"
              >
                {/* Number badge */}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#f97316] flex items-center justify-center shrink-0 shadow-lg shadow-[#f97316]/20">
                  <span className="text-white font-black text-lg">{step.number}</span>
                </div>

                {/* Content */}
                <div className="flex-1 bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 hover:border-[#f97316]/20 transition-colors">
                  <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
