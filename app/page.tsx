"use client";

import { motion } from "framer-motion";

export default function Home() {
  const roster = [
    { name: "dedmos", role: "IGL", flag: "🇨🇴" },
    { name: "Peloncito", role: "Controller", flag: "🇨🇴" },
    { name: "gioØ2x", role: "Duelist", flag: "🇨🇴" },
    { name: "paganus", role: "Sentinel", flag: "🇨🇴" },
    { name: "CRUNCH", role: "Flex", flag: "🇨🇴" },
  ];

  const recentMatches = [
    { opponent: "Tezcat Gaming", score: "2 : 1", result: "W", date: "2026/04/27", event: "VCL LAN Masters Playoffs SF" },
    { opponent: "AB3 Esports", score: "2 : 0", result: "W", date: "2026/04/15", event: "VCL LAN Masters Group Stage" },
    { opponent: "LAZER", score: "2 : 0", result: "W", date: "2026/04/13", event: "VCL LAN Masters Group Stage" },
    { opponent: "LYON", score: "0 : 3", result: "L", date: "2026/03/28", event: "VCL LAN Stage 1 Playoffs GF" },
    { opponent: "Tezcat Gaming", score: "3 : 2", result: "W", date: "2026/03/26", event: "VCL LAN Stage 1 Playoffs LBF" },
  ];

  return (
    <main>
      {/* Hero */}
      <motion.section 
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-bg-darker px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-6xl w-full">
          <motion.div 
            className="inline-block px-4 py-2 bg-primary/10 border border-primary text-primary text-xs font-bold uppercase mb-6"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            🏆 Top 2 LATAM - VCL LAN Masters
          </motion.div>
          <motion.div 
            className="flex justify-center mb-6"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <img src="/icono-contra.png" alt="Contra Esports Logo" className="h-24 w-24" />
          </motion.div>
          <motion.h1 
            className="text-7xl md:text-9xl font-black mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            CONTRA<br />
            <span className="text-primary">ESPORTS</span>
          </motion.h1>
          <motion.p 
            className="text-2xl text-text-secondary mb-8 max-w-2xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Organización colombiana de esports. Valorant VCL LATAM North y CS2.
          </motion.p>
          <motion.div 
            className="flex gap-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div>
              <div className="text-6xl font-black text-primary">2°</div>
              <div className="text-sm text-text-muted uppercase">LATAM North</div>
            </div>
            <div>
              <div className="text-6xl font-black text-primary">🇨🇴</div>
              <div className="text-sm text-text-muted uppercase">Colombia</div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Teams */}
      <motion.section 
        className="py-24 bg-bg-darker"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-xs font-bold uppercase mb-4">Nuestros Equipos</div>
            <h2 className="text-5xl font-black">Valorant & CS2</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              className="bg-bg-card border border-border p-8 hover:border-primary transition-all"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-3xl font-black text-primary mb-4">VALORANT</h3>
              <p className="text-text-secondary mb-6">VCL LATAM North - Top 2 LATAM</p>
              <div className="text-sm text-text-muted">Rating: 1558 | Record: 10W 8L</div>
            </motion.div>
            <motion.div 
              className="bg-bg-card border border-border p-8 hover:border-primary transition-all"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-3xl font-black text-primary mb-4">CS2</h3>
              <p className="text-text-secondary mb-6">Próximamente en LATAM</p>
              <div className="text-sm text-text-muted">En desarrollo</div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Roster */}
      <motion.section 
        className="py-24 bg-bg-dark"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-xs font-bold uppercase mb-4">Roster Valorant</div>
            <h2 className="text-5xl font-black">Nuestro Equipo</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {roster.map((p, i) => (
              <motion.div 
                key={i} 
                className="bg-bg-card border border-border hover:border-primary transition-all"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="h-72 bg-gradient-to-br from-primary/20 to-bg-darker flex items-center justify-center text-6xl font-black text-primary border-b border-border">
                  {p.name[0]}
                </div>
                <div className="p-6">
                  <div className="text-2xl mb-1">{p.flag}</div>
                  <h3 className="text-2xl font-bold mb-1">{p.name}</h3>
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase mt-2">{p.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Matches */}
      <motion.section 
        className="py-24 bg-bg-darker"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-xs font-bold uppercase mb-4">Últimos Resultados</div>
            <h2 className="text-5xl font-black">Partidos Recientes</h2>
          </div>
          <div className="space-y-4">
            {recentMatches.map((match, i) => (
              <motion.div 
                key={i} 
                className="bg-bg-card border border-border p-6 hover:border-primary transition-all"
                whileHover={{ scale: 1.01 }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-lg font-bold">{match.event}</div>
                    <div className="text-text-secondary">vs {match.opponent}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-black ${match.result === 'W' ? 'text-green-500' : 'text-red-500'}`}>
                      {match.score}
                    </div>
                    <div className="text-sm text-text-muted">{match.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About */}
      <motion.section 
        className="py-24 bg-bg-dark"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-black mb-8">Sobre Contra</h2>
          <p className="text-xl text-text-secondary mb-8">
            Contra Esports es una organización colombiana fundada por BBB Plata (@plataquintero24). Representamos a Colombia en la escena 
            competitiva de Valorant.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-black text-primary mb-2">🇨🇴</div>
              <div className="text-lg font-bold">Colombia</div>
              <div className="text-text-secondary">Orgullo nacional</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">🥈</div>
              <div className="text-lg font-bold">Top 2 LATAM</div>
              <div className="text-text-secondary">Valorant VCL</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">⚔️</div>
              <div className="text-lg font-bold">Valorant & CS2</div>
              <div className="text-text-secondary">Dos juegos</div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-bg-darker border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h3 className="text-2xl font-black text-primary mb-4">CONTRA ESPORTS</h3>
          <p className="text-text-secondary mb-8">@contraesports | contraesports.com</p>
          <p className="text-sm text-text-muted">© 2026 Contra Esports. Desarrollado por <strong className="text-primary">Codenova</strong></p>
        </div>
      </footer>
    </main>
  );
}
