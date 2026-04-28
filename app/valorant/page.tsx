"use client";

import { motion } from "framer-motion";

export default function Valorant() {
  const roster = [
    { name: "dedmos", role: "IGL", flag: "🇨🇴", realName: "Dedmos" },
    { name: "Peloncito", role: "Controller", flag: "🇨🇴", realName: "Oscar Israel Palacios Martinez" },
    { name: "gioØ2x", role: "Duelist", flag: "🇨🇴", realName: "GioØ2x" },
    { name: "paganus", role: "Sentinel", flag: "🇨🇴", realName: "Paganus" },
    { name: "CRUNCH", role: "Flex", flag: "🇨🇴", realName: "Crunch" },
  ];

  const recentMatches = [
    { opponent: "Tezcat Gaming", score: "2 : 1", result: "W", date: "2026/04/27", event: "VCL LAN Masters Playoffs SF" },
    { opponent: "AB3 Esports", score: "2 : 0", result: "W", date: "2026/04/15", event: "VCL LAN Masters Group Stage" },
    { opponent: "LAZER", score: "2 : 0", result: "W", date: "2026/04/13", event: "VCL LAN Masters Group Stage" },
    { opponent: "LYON", score: "0 : 3", result: "L", date: "2026/03/28", event: "VCL LAN Stage 1 Playoffs GF" },
    { opponent: "Tezcat Gaming", score: "3 : 2", result: "W", date: "2026/03/26", event: "VCL LAN Stage 1 Playoffs LBF" },
  ];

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
            VALORANT
          </motion.h1>
          <motion.p 
            className="text-2xl text-text-secondary mb-8 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            VCL LATAM North - Top 2 LATAM - Rating 1558
          </motion.p>
          <motion.div 
            className="flex justify-center gap-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div>
              <div className="text-6xl font-black text-primary">2°</div>
              <div className="text-sm text-text-muted uppercase">LATAM North</div>
            </div>
            <div>
              <div className="text-6xl font-black text-primary">🇨🇴</div>
              <div className="text-sm text-text-muted uppercase">Colombia</div>
            </div>
            <div>
              <div className="text-6xl font-black text-primary">1558</div>
              <div className="text-sm text-text-muted uppercase">Rating</div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Roster */}
      <motion.section 
        className="py-24 bg-bg-darker"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-xs font-bold uppercase mb-4">Roster Actual</div>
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
                  <p className="text-sm text-text-secondary mb-2">{p.realName}</p>
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase mt-2">{p.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-xs font-bold uppercase">Coach: Swish</div>
          </div>
        </div>
      </motion.section>

      {/* Matches */}
      <motion.section 
        className="py-24 bg-bg-dark"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-xs font-bold uppercase mb-4">Últimos Resultados</div>
            <h2 className="text-5xl font-black">Historial de Partidos</h2>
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
    </main>
  );
}