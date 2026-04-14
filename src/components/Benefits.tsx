import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Clock, UserCheck, BarChart3 } from 'lucide-react'

const benefits = [
  {
    icon: TrendingUp,
    metric: '+30%',
    title: 'Más ingresos',
    desc: 'Menos ausencias y más turnos completos significa más plata a fin de mes. Un recordatorio automático recupera turnos que antes se perdían.',
    color: '#25d366',
  },
  {
    icon: Clock,
    metric: '2h/día',
    title: 'Tiempo recuperado',
    desc: 'En promedio, los barberos pasan 2 horas diarias coordinando turnos por mensajes. Con Barber Bot, ese tiempo es tuyo.',
    color: '#f97316',
  },
  {
    icon: UserCheck,
    metric: '0',
    title: 'Ausencias sin aviso',
    desc: 'Los recordatorios automáticos y la opción de cancelar por WhatsApp reducen las ausencias a casi cero. El turno libre se ofrece a otro cliente.',
    color: '#818cf8',
  },
  {
    icon: BarChart3,
    metric: '100%',
    title: 'Control del negocio',
    desc: 'Sabés qué días son más ocupados, qué barbero trabaja mejor, qué servicios piden más. Datos reales para tomar decisiones de verdad.',
    color: '#38bdf8',
  },
]

export default function Benefits() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            Resultados reales
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            ¿Qué cambia cuando usás Barber Bot?
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No son promesas. Son las consecuencias directas de automatizar lo que hoy hacés a mano.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {benefits.map((b, i) => {
            const Icon = b.icon
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#111111] border border-white/5 rounded-2xl p-7 hover:border-white/10 transition-colors group"
              >
                <div className="flex items-start gap-5">
                  {/* Metric */}
                  <div>
                    <span
                      className="text-4xl font-black leading-none block mb-1"
                      style={{ color: b.color }}
                    >
                      {b.metric}
                    </span>
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center"
                      style={{ background: b.color + '15' }}
                    >
                      <Icon className="w-4 h-4" style={{ color: b.color }} />
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-bold text-white text-lg mb-2">{b.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
