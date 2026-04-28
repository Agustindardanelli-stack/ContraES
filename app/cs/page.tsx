"use client";

import { motion } from "framer-motion";

export default function CS() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <motion.section 
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-bg-darker px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-6xl w-full text-center">
          <motion.h1 
            className="text-7xl md:text-9xl font-black mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            CS2
          </motion.h1>
          <motion.p 
            className="text-2xl text-text-secondary mb-8 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Próximamente en LATAM - En desarrollo
          </motion.p>
          <motion.div 
            className="flex justify-center gap-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div>
              <div className="text-6xl font-black text-primary">🇨🇴</div>
              <div className="text-sm text-text-muted uppercase">Colombia</div>
            </div>
            <div>
              <div className="text-6xl font-black text-primary">⚔️</div>
              <div className="text-sm text-text-muted uppercase">Counter-Strike 2</div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Coming Soon */}
      <motion.section 
        className="py-24 bg-bg-darker"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-black mb-8">Próximamente</h2>
          <p className="text-xl text-text-secondary mb-8">
            Nuestro equipo de CS2 está en formación. Mantente al tanto de las novedades en nuestras redes sociales.
          </p>
          <div className="inline-block px-6 py-3 bg-primary text-black font-bold uppercase">
            @contraesports
          </div>
        </div>
      </motion.section>
    </main>
  );
}