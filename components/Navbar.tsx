"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      className="fixed top-0 w-full bg-bg-darker/80 backdrop-blur-md border-b border-border z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <img src="/icono-contra.png" alt="Contra Esports Logo" className="h-8 w-8" />
          <span className="text-2xl font-black text-primary">CONTRA</span>
        </Link>
        <div className="flex gap-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/valorant" className="hover:text-primary transition-colors">Valorant</Link>
          <Link href="/cs" className="hover:text-primary transition-colors">CS2</Link>
        </div>
      </div>
    </motion.nav>
  );
}