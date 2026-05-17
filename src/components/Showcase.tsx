import { motion } from 'framer-motion'

export default function Showcase() {
  return (
    <section id="showcase" className="py-32 px-6 md:px-24 flex flex-col items-center justify-center text-center overflow-hidden bg-bgDeep">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl flex flex-col items-center gap-6"
      >
        <span className="text-xs font-semibold tracking-widest text-indigo-400 uppercase">Architecture of Craft</span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-appleWhite">
          Engineered for complete cognitive calm.
        </h2>
        <p className="text-base text-appleGray max-w-xl leading-relaxed">
          Zero intrusive pings. No loud rings. Every vibration frequency is custom-tuned to human biological rest markers, filtering out digital noise entirely.
        </p>

        {/* Dynamic Interactive Accent Border Layout Display Box */}
        <motion.div 
          className="mt-12 w-full aspect-video md:w-[640px] rounded-2xl border border-white/[0.06] bg-neutral-900/20 relative flex items-center justify-center p-8 overflow-hidden group"
          whileHover={{ borderColor: "rgba(99, 102, 241, 0.3)" }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <p className="text-xs text-appleGray tracking-wider uppercase font-mono border border-white/10 px-4 py-2 rounded-md bg-bgDeep/80 z-10">
            [ Interactive Hardware CAD View ]
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}