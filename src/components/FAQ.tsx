import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: '¿Necesito instalar alguna app?',
    a: 'No. Ni vos ni tus clientes necesitan instalar nada. Tus clientes usan el mismo WhatsApp que ya tienen. Vos accedés al panel desde cualquier navegador, ya sea desde el celular o la computadora.',
  },
  {
    q: '¿Funciona con mi número de WhatsApp actual?',
    a: 'Funciona con WhatsApp Business API, que puede vincularse a un número nuevo o migrar tu número actual. Te ayudamos con todo ese proceso al momento de la configuración, sin que pierdas tus conversaciones anteriores.',
  },
  {
    q: '¿Es difícil de usar?',
    a: 'Para nada. El panel es muy visual e intuitivo — como un Excel pero más fácil. Si sabés usar WhatsApp y Google, podés usar Barber Bot. La configuración inicial la hacemos nosotros y te explicamos todo en menos de una hora.',
  },
  {
    q: '¿Puedo cancelarlo cuando quiera?',
    a: 'Sí. No hay contratos ni permanencia mínima. Pagás mes a mes y cancelás cuando quieras. Sin preguntas y sin penalizaciones.',
  },
  {
    q: '¿Funciona para más de un barbero?',
    a: 'Sí. Podés cargar todos los barberos que necesites, cada uno con sus propios horarios y días de trabajo. Los clientes pueden elegir con quién quieren y el sistema gestiona la disponibilidad de cada uno por separado.',
  },
  {
    q: '¿Qué pasa si el cliente quiere hablar con una persona?',
    a: 'Si el cliente escribe algo que el bot no entiende, el sistema lo avisa para que atiendas manualmente. El bot no reemplaza la atención humana — la libera. Para todo lo que es rutina (turnos, recordatorios) lo hace solo. Para lo demás, entrás vos.',
  },
  {
    q: '¿Cuánto tarda en estar listo?',
    a: 'En general, 24 a 48 horas. Nos encargamos de la configuración inicial: subimos los servicios, los barberos y los horarios. Vos solo aprobás todo y empezás a usarlo.',
  },
  {
    q: '¿Necesito tener experiencia con tecnología?',
    a: 'No. Si podés abrir WhatsApp y escribir un mensaje, podés usar Barber Bot. Lo diseñamos pensando en personas que no son técnicas. El soporte también lo hacemos por WhatsApp.',
  },
]

function FAQItem({ faq, index, inView }: { faq: (typeof faqs)[0]; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="border border-white/5 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-[#111111] hover:bg-[#1a1a1a] transition-colors"
      >
        <span className="font-semibold text-white text-sm sm:text-base">{faq.q}</span>
        <ChevronDown
          className={`w-4 h-4 text-white/40 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 bg-[#111111] border-t border-white/5">
              <p className="text-white/55 text-sm leading-relaxed pt-4">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="faq" ref={ref} className="py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest block mb-3">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
            ¿Tenés dudas?
          </h2>
          <p className="text-white/50 text-base max-w-md mx-auto">
            Las preguntas más comunes que nos hacen. Si la tuya no está, escribinos por WhatsApp.
          </p>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} faq={faq} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
