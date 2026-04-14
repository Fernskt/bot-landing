import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle2, Scissors } from 'lucide-react'

const chatMessages = [
  { from: 'client', text: 'Hola, quiero sacar turno' },
  {
    from: 'bot',
    text: '¡Bienvenido a BarberBot! 💈 ¿Qué servicio querés?\n\n1. Corte de cabello — $3.500\n2. Corte + barba — $5.000\n3. Afeitado — $2.500',
  },
  { from: 'client', text: '2. Corte + barba' },
  {
    from: 'bot',
    text: 'Perfecto. ¿Con quién preferís?\n\n1. Marcos\n2. Rodrigo\n3. Cualquiera disponible',
  },
  { from: 'client', text: '1. Marcos' },
  {
    from: 'bot',
    text: 'Marcos tiene disponibilidad este viernes 18 de abril:\n\n🕐 10:00  🕑 11:00  🕒 14:00  🕓 15:00\n\n¿Cuál te viene bien?',
  },
  { from: 'client', text: '10:00' },
  {
    from: 'bot',
    text: '✅ ¡Turno confirmado!\n\nViernes 18/04 a las 10:00\nCon Marcos — Corte + barba\n\nTe voy a recordar 24h antes. Si no podés venir, avisame y lo cancelamos.',
  },
]

const adminStats = [
  { label: 'Turnos hoy', value: '12', color: '#f97316' },
  { label: 'Completados', value: '8', color: '#25d366' },
  { label: 'Pendientes', value: '4', color: '#818cf8' },
  { label: 'Rating promedio', value: '4.8 ⭐', color: '#fbbf24' },
]

export default function Demo() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="py-24 bg-[#111111] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            En acción
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
            Así se ve Barber Bot
            <br />
            <span className="text-white/40">en el día a día</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            A la izquierda, lo que ve tu cliente. A la derecha, lo que ves vos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* WhatsApp Chat Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3 pl-1">
              Lo que ve tu cliente
            </p>
            <div className="bg-[#0f1c13] rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
              {/* WA Header */}
              <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#f97316] flex items-center justify-center">
                  <Scissors className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">BarberBot 💈</p>
                  <p className="text-white/60 text-xs">en línea</p>
                </div>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-3 max-h-96 overflow-y-auto" style={{ background: '#0b141a' }}>
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                    className={`flex ${msg.from === 'client' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line ${
                        msg.from === 'client'
                          ? 'bg-[#005c4b] text-white rounded-br-sm'
                          : 'bg-[#202c33] text-white/90 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Admin Panel Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3 pl-1">
              Lo que ves vos en el panel
            </p>
            <div className="bg-[#111111] rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
              {/* Panel header */}
              <div className="bg-[#1a1a1a] border-b border-white/5 px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-[#f97316]" />
                  <span className="text-white text-sm font-bold">Panel de control</span>
                </div>
                <span className="text-white/30 text-xs">Lunes 14 Abr</span>
              </div>

              <div className="p-5 space-y-5">
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-3">
                  {adminStats.map((s) => (
                    <div key={s.label} className="bg-[#1a1a1a] rounded-xl p-4 border border-white/5">
                      <p className="text-white/40 text-xs mb-1">{s.label}</p>
                      <p className="text-white font-black text-xl" style={{ color: s.color }}>
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Upcoming appointments */}
                <div>
                  <p className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">
                    Próximos turnos
                  </p>
                  <div className="space-y-2">
                    {[
                      { hora: '10:00', cliente: 'Martín G.', servicio: 'Corte + barba', barbero: 'Marcos', color: '#25d366' },
                      { hora: '11:00', cliente: 'Diego R.', servicio: 'Corte', barbero: 'Rodrigo', color: '#f97316' },
                      { hora: '12:00', cliente: 'Lucas P.', servicio: 'Corte + barba', barbero: 'Marcos', color: '#818cf8' },
                    ].map((apt) => (
                      <div
                        key={apt.hora}
                        className="flex items-center gap-3 bg-[#1a1a1a] rounded-xl px-4 py-3 border border-white/5"
                      >
                        <span className="text-xs font-bold text-white/50 w-10 shrink-0">{apt.hora}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-xs font-semibold truncate">{apt.cliente}</p>
                          <p className="text-white/40 text-xs truncate">{apt.servicio} · {apt.barbero}</p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: apt.color }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Credibility note */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center text-white/30 text-sm mt-10"
        >
          Esto no es una maqueta. El sistema ya está funcionando y siendo usado en producción.
        </motion.p>
      </div>
    </section>
  )
}
