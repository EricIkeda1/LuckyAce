import { motion } from "motion/react";

interface WinEffectProps {
  isVisible: boolean;
  isJackpot: boolean;
  winAmount: number;
}

export function WinEffect({ isVisible, isJackpot, winAmount }: WinEffectProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none bg-black/40 backdrop-blur-sm"
    >
      <div className="text-center">
        {isJackpot ? (
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotateY: [0, 10, -10, 0],
            }}
            transition={{
              duration: 0.8,
              repeat: 2,
              ease: "easeInOut"
            }}
            className="relative bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-600 text-black px-12 py-8 rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden"
          >
            {/* Brilho de fundo */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            
            <div className="relative z-10">
              <motion.div 
                className="text-8xl mb-4"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1, repeat: 2 }}
              >
                🎰
              </motion.div>
              <div className="text-6xl mb-4 tracking-wider">JACKPOT!</div>
              <div className="text-4xl mb-2 text-amber-900">7️⃣7️⃣7️⃣</div>
              <div className="text-2xl bg-black/20 rounded-full px-6 py-2">
                +{winAmount.toLocaleString()} créditos
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            animate={{ 
              scale: [1, 1.15, 1],
              y: [0, -10, 0]
            }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-emerald-500 via-green-500 to-emerald-600 text-white px-8 py-6 rounded-2xl shadow-2xl border-2 border-emerald-300"
          >
            <div className="text-5xl mb-3">🎉</div>
            <div className="text-3xl mb-2 tracking-wide">VITÓRIA!</div>
            <div className="text-xl bg-black/20 rounded-full px-4 py-1">
              +{winAmount.toLocaleString()} créditos
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Confetti effect para jackpot */}
      {isJackpot && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 80 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: "50%",
                y: "50%",
                rotate: 0,
                scale: Math.random() * 0.5 + 0.5,
              }}
              animate={{
                x: `${50 + (Math.random() - 0.5) * 300}%`,
                y: `${50 + (Math.random() - 0.5) * 300}%`,
                rotate: Math.random() * 720,
                scale: 0,
              }}
              transition={{
                duration: Math.random() * 2 + 2,
                ease: "easeOut",
              }}
              className={`absolute w-3 h-3 rounded-full ${
                Math.random() > 0.5 ? 'bg-amber-400' : 'bg-yellow-300'
              }`}
            />
          ))}
        </div>
      )}
      
      {/* Ondas de luz para jackpot */}
      {isJackpot && (
        <motion.div
          animate={{
            scale: [1, 3, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: 3,
            ease: "easeOut"
          }}
          className="absolute inset-0 rounded-full border-4 border-amber-400/50 pointer-events-none"
        />
      )}
    </motion.div>
  );
}