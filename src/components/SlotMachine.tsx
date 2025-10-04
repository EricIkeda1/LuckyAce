import { useState, useCallback, useEffect } from "react";
import { motion } from "motion/react";
import { SlotReel } from "./SlotReel";
import { GameStats } from "./GameStats";
import { WinEffect } from "./WinEffect";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCasinoSounds } from "./hooks/useCasinoSounds";

const SYMBOLS = ["🍒", "🍋", "🍊", "🍇", "⭐", "💎", "🔔", "7"];
const JACKPOT_SYMBOL = "7";

interface GameResult {
  symbols: [string, string, string];
  win: number;
  isJackpot: boolean;
}

export function SlotMachine() {
  const [credits, setCredits] = useState(1000);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<[string, string, string]>(["🍒", "🍋", "⭐"]);
  const [totalSpins, setTotalSpins] = useState(0);
  const [totalWins, setTotalWins] = useState(0);
  const [jackpots, setJackpots] = useState(0);
  const [showWinEffect, setShowWinEffect] = useState(false);
  const [lastWin, setLastWin] = useState({ amount: 0, isJackpot: false });
  const [showPrizeDialog, setShowPrizeDialog] = useState(false);
  
  const {
    playAmbientSound,
    playSpinSound,
    playReelStopSound,
    playWinSound,
    playJackpotSound,
    playButtonSound,
  } = useCasinoSounds();

  // Play ambient sound on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      playAmbientSound();
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [playAmbientSound]);

  const calculateWin = useCallback((symbols: [string, string, string]): GameResult => {
    const [s1, s2, s3] = symbols;
    
    // Jackpot - três 7s
    if (s1 === JACKPOT_SYMBOL && s2 === JACKPOT_SYMBOL && s3 === JACKPOT_SYMBOL) {
      return { symbols, win: 1000, isJackpot: true };
    }
    
    // Três símbolos iguais
    if (s1 === s2 && s2 === s3) {
      const multipliers: Record<string, number> = {
        "💎": 500,
        "⭐": 200,
        "🔔": 150,
        "🍇": 100,
        "🍊": 80,
        "🍋": 60,
        "🍒": 40,
      };
      return { symbols, win: multipliers[s1] || 20, isJackpot: false };
    }
    
    // Dois símbolos iguais
    if (s1 === s2 || s2 === s3 || s1 === s3) {
      return { symbols, win: 10, isJackpot: false };
    }
    
    // Pelo menos um 7
    if (symbols.includes(JACKPOT_SYMBOL)) {
      return { symbols, win: 5, isJackpot: false };
    }
    
    return { symbols, win: 0, isJackpot: false };
  }, []);

  const spin = useCallback(async () => {
    if (isSpinning || credits < 10) return;
    
    playButtonSound();
    playSpinSound();
    
    setCredits(prev => prev - 10); // Custo da jogada
    setIsSpinning(true);
    setTotalSpins(prev => prev + 1);
    
    // Simula o tempo de spin
    setTimeout(() => {
      const newSymbols: [string, string, string] = [
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      ];
      
      const result = calculateWin(newSymbols);
      
      setLastResult(result.symbols);
      setIsSpinning(false);
      
      // Play reel stop sound
      playReelStopSound();
      
      if (result.win > 0) {
        setCredits(prev => prev + result.win);
        setTotalWins(prev => prev + 1);
        
        if (result.isJackpot) {
          setJackpots(prev => prev + 1);
          setTimeout(() => playJackpotSound(), 500);
        } else {
          setTimeout(() => playWinSound(), 300);
        }
        
        setLastWin({ amount: result.win, isJackpot: result.isJackpot });
        setShowWinEffect(true);
        
        setTimeout(() => setShowWinEffect(false), 4000);
      }
    }, 2500);
  }, [isSpinning, credits, calculateWin, playButtonSound, playSpinSound, playReelStopSound, playWinSound, playJackpotSound]);

  const resetGame = () => {
    playButtonSound();
    setCredits(1000);
    setTotalSpins(0);
    setTotalWins(0);
    setJackpots(0);
    setLastResult(["🍒", "🍋", "⭐"]);
  };

  return (
    <div className="h-screen overflow-hidden relative">
      {/* Background com imagem */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1658331474013-475e8572a9ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3MlMjBhbmdlbGVzJTIwbHV4dXJ5JTIwY2FzaW5vJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU5NTM5NjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Casino Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-amber-950/20 to-black/50"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 h-full overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto h-full flex flex-col">
          {/* Header elegante */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-8 flex-shrink-0"
          >
            <div className="inline-block mb-6">
              <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                <h1 className="text-8xl mb-2 tracking-wider">LOS ANGELES</h1>
                <div className="text-4xl tracking-[0.3em] opacity-90">CASINO ROYAL</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1 max-w-32"></div>
              <span className="text-amber-100 text-lg tracking-wider uppercase">Premium Gaming Experience</span>
              <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1 max-w-32"></div>
            </div>
          </motion.div>

          <div className="grid xl:grid-cols-4 gap-8 flex-1 min-h-0">
            {/* Estatísticas - Painel lateral */}
            <div className="xl:col-span-1 flex flex-col">
              <GameStats
                credits={credits}
                totalSpins={totalSpins}
                totalWins={totalWins}
                jackpots={jackpots}
              />
              
              <div className="mt-6 text-center">
                <Button
                  onClick={resetGame}
                  variant="outline"
                  className="bg-zinc-900/50 text-amber-100 border-amber-500/30 hover:bg-amber-900/30 hover:border-amber-400 backdrop-blur-sm"
                >
                  <span className="mr-2">🔄</span>
                  Novo Jogo
                </Button>
              </div>
            </div>

            {/* Máquina Caça-níqueis - Área principal */}
            <div className="xl:col-span-3 flex flex-col min-h-0">
              <motion.div
                animate={isSpinning ? { 
                  scale: [1, 1.005, 1],
                  rotateY: [0, 0.5, 0, -0.5, 0]
                } : {}}
                transition={{ duration: 0.15, repeat: isSpinning ? Infinity : 0 }}
                className="bg-gradient-to-b from-zinc-900/90 via-black/95 to-zinc-900/90 rounded-3xl p-8 shadow-2xl border border-amber-500/20 backdrop-blur-sm flex-1 flex flex-col min-h-0"
              >
                {/* Header da máquina */}
                <div className="text-center mb-6 flex-shrink-0">
                  <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-amber-500/20 via-yellow-500/30 to-amber-500/20 rounded-2xl border border-amber-400/30 mb-4">
                    <div className="text-5xl">🎰</div>
                    <div>
                      <div className="text-3xl text-amber-100 tracking-wider">LUCKY SEVEN</div>
                      <div className="text-sm text-amber-300 tracking-wider uppercase">Exclusive Edition</div>
                    </div>
                    <div className="text-5xl">🎰</div>
                  </div>
                  <div className="text-amber-200/80">Aposta mínima: 10 créditos</div>
                </div>

                {/* Rolos principais */}
                <div className="flex justify-center gap-6 mb-8 p-6 bg-gradient-to-b from-zinc-800/50 to-black/50 rounded-2xl border border-amber-500/20 flex-shrink-0">
                  {[0, 1, 2].map(index => (
                    <SlotReel
                      key={index}
                      symbols={SYMBOLS}
                      isSpinning={isSpinning}
                      finalSymbol={lastResult[index]}
                      reelIndex={index}
                    />
                  ))}
                </div>

                {/* Controles */}
                <div className="text-center mb-6 flex-shrink-0">
                  <Button
                    onClick={spin}
                    disabled={isSpinning || credits < 10}
                    size="lg"
                    className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 hover:from-amber-500 hover:via-yellow-400 hover:to-amber-500 text-black px-16 py-6 rounded-2xl text-2xl shadow-2xl transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 border-2 border-amber-400/50"
                  >
                    {isSpinning ? (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="inline-block mr-3"
                      >
                        🎰
                      </motion.span>
                    ) : (
                      <span className="mr-3">🎰</span>
                    )}
                    {isSpinning ? "GIRANDO..." : "GIRAR AGORA"}
                  </Button>
                  
                  {credits < 10 && (
                    <div className="mt-4 px-4 py-2 bg-red-900/50 border border-red-500/50 rounded-lg text-red-200">
                      ⚠️ Saldo insuficiente para apostar
                    </div>
                  )}
                </div>

                {/* Tabela de prêmios elegante */}
                <div className="bg-gradient-to-b from-zinc-800/30 to-black/30 rounded-2xl p-4 border border-amber-500/20 flex-1 min-h-0 overflow-y-auto">
                  <div className="text-center mb-4">
                    <div className="inline-flex items-center gap-3">
                      <div className="text-xl">🏆</div>
                      <h3 className="text-xl text-amber-100 tracking-wider">TABELA DE PRÊMIOS</h3>
                      <div className="text-xl">🏆</div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-3 mb-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-gradient-to-r from-yellow-900/30 to-amber-900/30 rounded-lg border border-amber-500/20">
                        <span className="text-amber-100 text-sm">7️⃣7️⃣7️⃣ (JACKPOT)</span>
                        <span className="text-amber-400 text-sm">1.000</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-zinc-800/30 rounded-lg">
                        <span className="text-zinc-100 text-sm">💎💎💎</span>
                        <span className="text-purple-400 text-sm">500</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-zinc-800/30 rounded-lg">
                        <span className="text-zinc-100 text-sm">⭐⭐⭐</span>
                        <span className="text-blue-400 text-sm">200</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-zinc-800/30 rounded-lg">
                        <span className="text-zinc-100 text-sm">🔔🔔🔔</span>
                        <span className="text-green-400 text-sm">150</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-zinc-800/30 rounded-lg">
                        <span className="text-zinc-100 text-sm">Dois iguais</span>
                        <span className="text-zinc-400 text-sm">10</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-zinc-800/30 rounded-lg">
                        <span className="text-zinc-100 text-sm">Um 7️⃣</span>
                        <span className="text-amber-300 text-sm">5</span>
                      </div>
                    </div>
                  </div>

                  <Dialog open={showPrizeDialog} onOpenChange={setShowPrizeDialog}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full bg-amber-900/20 border-amber-500/30 text-amber-100 hover:bg-amber-800/30 hover:border-amber-400/50"
                        onClick={() => playButtonSound()}
                      >
                        📋 Ver Tabela Completa
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl bg-gradient-to-b from-zinc-900 via-black to-zinc-900 border-amber-500/30 text-amber-100">
                      <DialogHeader>
                        <DialogTitle className="text-center text-2xl text-amber-100 tracking-wider">
                          🏆 TABELA COMPLETA DE PRÊMIOS 🏆
                        </DialogTitle>
                        <DialogDescription className="text-center text-amber-200/80">
                          Confira todas as combinações vencedoras e seus respectivos prêmios em créditos
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        {/* Jackpot */}
                        <div className="text-center p-6 bg-gradient-to-r from-yellow-900/40 to-amber-900/40 rounded-xl border border-amber-500/30">
                          <div className="text-4xl mb-2">🎰</div>
                          <div className="text-2xl text-amber-300 mb-2">JACKPOT SUPREMO</div>
                          <div className="text-lg text-amber-100 mb-3">7️⃣ 7️⃣ 7️⃣</div>
                          <div className="text-3xl text-amber-400">1.000 CRÉDITOS</div>
                          <div className="text-sm text-amber-200 mt-2">A combinação mais rara e valiosa!</div>
                        </div>

                        {/* Prêmios principais */}
                        <div>
                          <h4 className="text-lg text-amber-200 mb-4 text-center">🌟 COMBINAÇÕES TRIPLAS 🌟</h4>
                          <div className="grid md:grid-cols-3 gap-3">
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-purple-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">💎💎💎</div>
                                  <div className="text-sm text-purple-300">Diamantes Triplos</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-purple-400">500</div>
                                  <div className="text-xs text-purple-300">créditos</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-blue-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">⭐⭐⭐</div>
                                  <div className="text-sm text-blue-300">Estrelas Triplas</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-blue-400">200</div>
                                  <div className="text-xs text-blue-300">créditos</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-green-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">🔔🔔🔔</div>
                                  <div className="text-sm text-green-300">Sinos Triplos</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-green-400">150</div>
                                  <div className="text-xs text-green-300">créditos</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-indigo-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">🍇🍇🍇</div>
                                  <div className="text-sm text-indigo-300">Uvas Triplas</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-indigo-400">100</div>
                                  <div className="text-xs text-indigo-300">créditos</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-orange-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">🍊🍊🍊</div>
                                  <div className="text-sm text-orange-300">Laranjas Triplas</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-orange-400">80</div>
                                  <div className="text-xs text-orange-300">créditos</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-yellow-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">🍋🍋🍋</div>
                                  <div className="text-sm text-yellow-300">Limões Triplos</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-yellow-400">60</div>
                                  <div className="text-xs text-yellow-300">créditos</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="p-4 bg-zinc-800/40 rounded-lg border border-red-500/20">
                              <div className="flex justify-between items-center">
                                <div>
                                  <div className="text-2xl mb-1">🍒🍒🍒</div>
                                  <div className="text-sm text-red-300">Cerejas Triplas</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl text-red-400">40</div>
                                  <div className="text-xs text-red-300">créditos</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Prêmios menores */}
                        <div>
                          <h4 className="text-lg text-amber-200 mb-4 text-center">💰 PRÊMIOS CONSOLAÇÃO 💰</h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div className="p-3 bg-zinc-800/30 rounded-lg">
                              <div className="flex justify-between items-center">
                                <span className="text-zinc-200">Duas figuras iguais</span>
                                <span className="text-zinc-300">10 créditos</span>
                              </div>
                            </div>
                            
                            <div className="p-3 bg-zinc-800/30 rounded-lg">
                              <div className="flex justify-between items-center">
                                <span className="text-amber-200">Qualquer 7️⃣</span>
                                <span className="text-amber-300">5 créditos</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Informações extras */}
                        <div className="text-center p-4 bg-zinc-900/50 rounded-lg border border-zinc-700/50">
                          <div className="text-sm text-zinc-300 mb-2">
                            💡 <strong>Dica:</strong> O símbolo 7️⃣ é especial - mesmo um único 7 te dá créditos!
                          </div>
                          <div className="text-xs text-zinc-400">
                            Custo por jogada: 10 créditos • Todas as combinações são verificadas automaticamente
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Efeito de vitória */}
      <WinEffect
        isVisible={showWinEffect}
        isJackpot={lastWin.isJackpot}
        winAmount={lastWin.amount}
      />
    </div>
  );
}