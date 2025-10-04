import { motion } from "motion/react";

interface SlotReelProps {
  symbols: string[];
  isSpinning: boolean;
  finalSymbol: string;
  reelIndex: number;
}

export function SlotReel({ symbols, isSpinning, finalSymbol, reelIndex }: SlotReelProps) {
  const spinDuration = 1 + reelIndex * 0.3; // Cada rolo para em tempos diferentes
  
  return (
    <div className="relative w-24 h-32 bg-gradient-to-b from-zinc-900 via-black to-zinc-900 rounded-xl overflow-hidden border-2 border-amber-400/50 shadow-2xl shadow-amber-500/20">
      {/* Efeito de brilho interno */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-400/10 via-transparent to-amber-400/10 pointer-events-none"></div>
      
      <motion.div
        className="absolute w-full"
        animate={
          isSpinning
            ? {
                y: [0, -640], // Simula muitos símbolos passando
                transition: {
                  duration: spinDuration,
                  ease: "easeOut",
                  repeat: 0,
                },
              }
            : { y: 0 }
        }
        initial={{ y: 0 }}
      >
        {/* Símbolos que passam durante o spin */}
        {isSpinning &&
          Array.from({ length: 20 }).map((_, index) => (
            <div
              key={index}
              className="h-32 flex items-center justify-center border-b border-zinc-700/50"
            >
              <span className="text-4xl drop-shadow-lg">
                {symbols[Math.floor(Math.random() * symbols.length)]}
              </span>
            </div>
          ))}
        
        {/* Símbolo final */}
        {!isSpinning && (
          <div className="h-32 flex items-center justify-center">
            <span className="text-4xl drop-shadow-lg filter brightness-110">{finalSymbol}</span>
          </div>
        )}
      </motion.div>
      
      {/* Linha indicadora elegante */}
      <div className="absolute top-1/2 left-2 right-2 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent transform -translate-y-0.5"></div>
      
      {/* Reflexos laterais */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400/30 via-amber-400/10 to-amber-400/30"></div>
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400/30 via-amber-400/10 to-amber-400/30"></div>
    </div>
  );
}