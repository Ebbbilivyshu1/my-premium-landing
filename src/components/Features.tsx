import { motion } from 'framer-motion'

const features = [
  { title: "Bio-Telemetry", desc: "Real-time neural sync patterns measuring continuous stress and focus states." },
  { title: "40hr Reserve", desc: "Custom structural solid-state energy cell built for deep endurance runs." },
  { title: "Sapphire Crystal", desc: "A bespoke scratchproof exterior screen rated just under diamond hardness." }
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 md:px-24 border-t border-white/[0.04] bg-neutral-950/40 relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {features.map((feat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.15)" }}
            className="p-8 rounded-2xl border border-white/[0.05] bg-cardBg/40 backdrop-blur-sm transition-colors duration-300 cursor-pointer"
          >
            <h3 className="text-lg font-medium text-appleWhite mb-3">{feat.title}</h3>
            <p className="text-sm text-appleGray leading-relaxed">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}