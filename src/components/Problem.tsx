import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Phone, CalendarX, MessageSquareOff, Users, TrendingDown } from 'lucide-react'

const pains = [
  {
    icon: Phone,
    title: 'Respondés mensajes todo el día',
    desc: 'Estás cortando y te llega un mensaje por WhatsApp. Parás, contestás, coordinás. Interrupciones que te hacen perder el ritmo y el tiempo.',
  },
  {
    icon: CalendarX,
    title: 'Los clientes no avisan que no vienen',
    desc: 'Reservaron a las 10:00, son las 10:15 y no apareció nadie. El turno se pierde, vos perdés plata y no podés hacer nada.',
  },
  {
    icon: MessageSquareOff,
    title: 'No tenés registro de nada',
    desc: '¿Cuántos turnos tuviste esta semana? ¿Qué cliente fue dos veces? ¿Cuál prefiere a Marcos? Lo tenés en la cabeza o en un papel.',
  },
  {
    icon: Users,
    title: 'Perdés clientes por mala organización',
    desc: 'Si tarda mucho en conseguir turno, si nadie le responde, si le olvidás el horario — se va a la competencia. Y no vuelve.',
  },
  {
    icon: TrendingDown,
    title: 'Tiempo perdido = plata perdida',
    desc: 'Cada hora que pasás coordinando turnos es una hora que no estás cortando, descansando o haciendo crecer tu negocio.',
  },
]

export default function Problem() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            El problema
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Manejar turnos a mano
            <br />
            <span className="text-white/40">te está costando más de lo que creés</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Esto le pasa a casi todas las barberías. Si te identificás con alguno de estos puntos, Barber Bot es para vos.
          </p>
        </motion.div>

        {/* Pain cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pains.map((pain, i) => {
            const Icon = pain.icon
            return (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-[#111111] border border-white/5 rounded-2xl p-6 hover:border-[#f97316]/20 transition-colors group ${
                  i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mb-4 group-hover:bg-red-500/15 transition-colors">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <h3 className="font-bold text-white text-base mb-2">{pain.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{pain.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Bridge line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-xl sm:text-2xl font-bold text-white/80">
            ¿Y si todo eso pasara solo,{' '}
            <span className="text-[#f97316]">sin que tengas que hacer nada?</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
