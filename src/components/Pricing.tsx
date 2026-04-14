import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle2, Zap } from 'lucide-react'

const WHATSAPP_NUMBER = '5491100000000'
const WHATSAPP_MSG_STARTER = encodeURIComponent('Hola, quiero el plan Starter de Barber Bot')
const WHATSAPP_MSG_PRO = encodeURIComponent('Hola, quiero el plan Pro de Barber Bot')

const plans = [
  {
    name: 'Starter',
    price: '$15.000',
    period: '/mes',
    desc: 'Para barberías que recién empiezan a automatizar.',
    features: [
      'Bot de WhatsApp para turnos',
      'Recordatorios automáticos (24h y 2h)',
      'Panel de administración web',
      'Hasta 2 barberos',
      'Historial básico de clientes',
      'Soporte por WhatsApp',
    ],
    cta: 'Empezar ahora',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG_STARTER}`,
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$25.000',
    period: '/mes',
    desc: 'Para barberías que quieren sacarle el máximo al sistema.',
    features: [
      'Todo lo del plan Starter',
      'Barberos ilimitados',
      'Lista de espera inteligente',
      'Feedback automático y calificaciones',
      'Historial completo de clientes + notas',
      'Estadísticas del negocio',
      'Configuración completa de horarios',
      'Soporte prioritario',
    ],
    cta: 'Quiero el plan Pro',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG_PRO}`,
    highlight: true,
  },
]

export default function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="pricing" ref={ref} className="py-24 bg-[#111111]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            Precios
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Simple. Sin letra chica.
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Pagás mes a mes. Cancelás cuando querés. Sin contratos ni permanencia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-2xl p-7 border transition-all ${
                plan.highlight
                  ? 'bg-[#f97316]/5 border-[#f97316]/30 shadow-lg shadow-[#f97316]/5'
                  : 'bg-[#1a1a1a] border-white/5'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full">
                    <Zap className="w-3 h-3" />
                    Más elegido
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="font-bold text-white text-xl mb-1">{plan.name}</h3>
                <p className="text-white/40 text-sm mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-[#f97316]' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className="text-white/40 text-sm mb-1">{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-7">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-white/70">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: plan.highlight ? '#f97316' : '#25d366' }}
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center font-bold text-sm py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 ${
                  plan.highlight
                    ? 'bg-[#f97316] hover:bg-[#ea580c] text-white shadow-lg shadow-[#f97316]/20'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Free trial note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-white/40 text-sm">
            ¿No estás seguro? Hablamos por WhatsApp y te hacemos una demo en vivo.
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Quiero ver una demo de Barber Bot')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f97316] hover:underline ml-1"
            >
              Pedir demo →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
