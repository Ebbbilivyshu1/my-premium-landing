import { motion } from 'framer-motion'

const navItems = ['Features', 'Design', 'Specs']

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl h-16
      border border-white/[0.08]
      bg-black/40
      backdrop-blur-2xl
      rounded-2xl
      px-6 md:px-10
      flex items-center justify-between"
    >
      {/* Logo */}
      <motion.div
        whileHover={{ opacity: 0.8 }}
        className="text-sm font-semibold tracking-[0.3em] text-white cursor-pointer"
      >
        AURA
      </motion.div>

      {/* Nav Items */}
      <div className="hidden md:flex items-center gap-10">
        {navItems.map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="relative text-[13px] tracking-wide text-zinc-400 hover:text-white transition-colors duration-300"
          >
            {item}

            {/* Underline */}
            <motion.span
              variants={{
                rest: {
                  width: 0,
                },
                hover: {
                  width: '100%',
                },
              }}
              transition={{
                duration: 0.3,
                ease: 'easeInOut',
              }}
              className="absolute left-0 -bottom-1 h-[1px] bg-white"
            />
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{
          scale: 1.04,
          backgroundColor: '#ffffff',
        }}
        whileTap={{ scale: 0.96 }}
        className="text-xs font-medium
        bg-white text-black
        px-5 py-2.5
        rounded-full
        transition-all duration-300
        shadow-[0_0_20px_rgba(255,255,255,0.08)]"
      >
        Pre-Order
      </motion.button>
    </motion.nav>
  )
}