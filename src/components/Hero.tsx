import { motion } from 'framer-motion'
import { useRef } from 'react'
import watchImage from '../assets/watch.avif'

function Hero() {
  const heroRef = useRef<HTMLDivElement | null>(null)

  const features = [
    {
      title: 'Titanium Build',
      desc: 'Crafted with aerospace-grade titanium for durability and elegance.',
    },
    {
      title: '48Hr Battery',
      desc: 'Extended intelligent battery optimization for uninterrupted usage.',
    },
    {
      title: 'AI Health Tracking',
      desc: 'Advanced biometric sensors powered by intelligent insights.',
    },
  ]

  return (
    <div
      style={{
        background: '#0a0a0a',
        color: 'white',
        overflow: 'hidden',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        style={{
          minHeight: '100vh',
          background:
            'radial-gradient(circle at top, rgba(255,255,255,0.08), #0a0a0a 55%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '40px 20px',
          position: 'relative',
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)',
            filter: 'blur(120px)',
            top: '-120px',
            zIndex: 0,
          }}
        />

        {/* Content */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '1000px',
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              color: '#888',
              letterSpacing: '4px',
              marginBottom: '20px',
              fontSize: '0.9rem',
            }}
          >
            NEXT GENERATION SMARTWATCH
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 6rem)',
              lineHeight: 0.95,
              marginBottom: '28px',
              fontWeight: 600,
              letterSpacing: '-4px',
            }}
          >
            Redefine
            <br />
            Minimal Tech
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            style={{
              maxWidth: '720px',
              color: '#a1a1aa',
              lineHeight: 1.8,
              margin: '0 auto 36px',
              fontSize: '1.05rem',
            }}
          >
            Precision engineered wearable technology crafted with premium
            materials and seamless interactions for modern lifestyles.
          </motion.p>

          {/* Buttons */}
          <div
            style={{
              display: 'flex',
              gap: '18px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(255,255,255,0.15)',
              }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '15px 34px',
                borderRadius: '999px',
                border: 'none',
                background: '#fff',
                color: '#000',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '1rem',
              }}
            >
              Buy Now
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05,
                background: 'rgba(255,255,255,0.05)',
              }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '15px 34px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.16)',
                background: 'transparent',
                color: '#fff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '1rem',
                backdropFilter: 'blur(10px)',
              }}
            >
              Explore
            </motion.button>
          </div>
        </div>

        {/* Product */}
        <motion.div
          animate={{ y: [-12, 12, -12] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{
            scale: 1.03,
          }}
          style={{
            marginTop: '80px',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'relative',
            background: '#050505',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 0 120px rgba(255,255,255,0.08)',
            zIndex: 2,
          }}
        >
          <img
            src={watchImage}
            alt="Premium Smartwatch"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.92,
            }}
          />
        </motion.div>
      </section>

      {/* FEATURE SECTION */}
      <section
        style={{
          padding: '120px 20px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            fontSize: '3rem',
            marginBottom: '70px',
            letterSpacing: '-2px',
          }}
        >
          Engineered For Precision
        </motion.h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
          }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                borderColor: 'rgba(255,255,255,0.2)',
              }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '28px',
                padding: '40px',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.4s ease',
              }}
            >
              <h3
                style={{
                  fontSize: '1.5rem',
                  marginBottom: '16px',
                }}
              >
                {feature.title}
              </h3>

              <p
                style={{
                  color: '#a1a1aa',
                  lineHeight: 1.8,
                }}
              >
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Hero