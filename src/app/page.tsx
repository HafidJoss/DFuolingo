'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const floatAnimation = {
  y: [-8, 8, -8],
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
};

const features = [
  {
    icon: '📚',
    title: 'Lecciones Interactivas',
    desc: 'Traduce frases, empareja palabras y completa ejercicios variados.',
  },
  {
    icon: '🗺️',
    title: 'Ruta de Aprendizaje',
    desc: 'Desbloquea unidades temáticas mientras avanzas en tu camino.',
  },
  {
    icon: '🏆',
    title: 'Gamificación',
    desc: 'Gana XP, mantén tu racha diaria y desbloquea logros.',
  },
];

const quechuaWords = [
  { qu: 'Allillanchu', es: '¿Cómo estás?' },
  { qu: 'Añay', es: 'Gracias' },
  { qu: 'Rimaykullayki', es: 'Hola' },
  { qu: 'Munay', es: 'Amor / Querer' },
  { qu: 'Pachamama', es: 'Madre Tierra' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Decorative background */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-10"
          style={{
            background:
              'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full opacity-8"
          style={{
            background:
              'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <span className="text-3xl">🦙</span>
          <span
            className="text-xl font-extrabold tracking-tight"
            style={{ color: 'var(--color-primary)' }}
          >
            DFuolingo
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/auth">
            <button className="btn-secondary text-sm">Iniciar Sesión</button>
          </Link>
        </motion.div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <div>
            <motion.h1
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="text-5xl md:text-6xl font-black leading-tight mb-6"
            >
              Aprende{' '}
              <span className="gradient-text">Quechua</span>
              <br />
              jugando
            </motion.h1>
            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="text-lg mb-8 leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              La forma más divertida de aprender Quechua Chanka. Lecciones
              interactivas, ejercicios gamificados y un camino de aprendizaje
              diseñado para que progreses todos los días.
            </motion.p>
            <motion.div
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="flex gap-4 flex-wrap"
            >
              <Link href="/auth">
                <motion.button
                  className="btn-primary text-lg px-8 py-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ¡Empezar Gratis!
                </motion.button>
              </Link>
            </motion.div>
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="flex items-center gap-6 mt-8"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span className="flex items-center gap-2">
                <span style={{ color: 'var(--color-primary)' }}>✓</span> 100%
                Gratuito
              </span>
              <span className="flex items-center gap-2">
                <span style={{ color: 'var(--color-primary)' }}>✓</span>{' '}
                Quechua Chanka
              </span>
              <span className="flex items-center gap-2">
                <span style={{ color: 'var(--color-primary)' }}>✓</span> Sin
                anuncios
              </span>
            </motion.div>
          </div>

          {/* Right — Floating word cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center min-h-[400px]"
          >
            {/* Central llama icon */}
            <motion.div
              animate={floatAnimation}
              className="text-8xl z-10 select-none"
            >
              🦙
            </motion.div>

            {/* Orbiting word cards */}
            {quechuaWords.map((word, i) => {
              const angle = (i / quechuaWords.length) * 360;
              const radius = 150;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.div
                  key={word.qu}
                  className="glass-card absolute px-4 py-3 text-center"
                  style={{
                    left: `calc(50% + ${x}px - 60px)`,
                    top: `calc(50% + ${y}px - 25px)`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.5 + i * 0.1,
                    duration: 0.5,
                    type: 'spring',
                  }}
                  whileHover={{
                    scale: 1.15,
                    boxShadow: 'var(--shadow-glow-green)',
                  }}
                >
                  <p
                    className="font-bold text-sm"
                    style={{ color: 'var(--color-primary-light)' }}
                  >
                    {word.qu}
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {word.es}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-extrabold text-center mb-16"
        >
          ¿Por qué <span className="gradient-text">DFuolingo</span>?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="glass-card p-8 text-center"
              whileHover={{
                y: -8,
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <motion.span
                className="text-5xl block mb-4"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                {feature.icon}
              </motion.span>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12"
          style={{
            background:
              'linear-gradient(135deg, rgba(88,204,2,0.1), rgba(28,176,246,0.1))',
            border: '1px solid rgba(88,204,2,0.2)',
          }}
        >
          <h2 className="text-3xl font-extrabold mb-4">
            ¿Listo para aprender Quechua?
          </h2>
          <p
            className="text-lg mb-8"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Únete y comienza tu viaje de aprendizaje hoy mismo.
          </p>
          <Link href="/auth">
            <motion.button
              className="btn-primary text-lg px-10 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Crear cuenta gratis
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className="relative z-10 border-t py-8 px-6 text-center"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
        }}
      >
        <p className="text-sm">
          © 2026 DFuolingo — Hecho con{' '}
          <span style={{ color: 'var(--color-accent-red)' }}>❤</span> para
          preservar el Quechua Chanka
        </p>
      </footer>
    </div>
  );
}
