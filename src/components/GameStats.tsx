interface GameStatsProps {
  credits: number;
  totalSpins: number;
  totalWins: number;
  jackpots: number;
}

export function GameStats({ credits, totalSpins, totalWins, jackpots }: GameStatsProps) {
  const winRate = totalSpins > 0 ? ((totalWins / totalSpins) * 100).toFixed(1) : "0.0";
  
  return (
    <div className="bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-2xl p-8 shadow-2xl border border-amber-500/30 backdrop-blur-sm">
      {/* Header elegante */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full border border-amber-500/30">
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
          <span className="text-amber-100 tracking-wider uppercase text-sm">Estatísticas do Jogador</span>
        </div>
      </div>
      
      {/* Créditos em destaque */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl p-6 border border-emerald-500/30 text-center">
          <div className="text-emerald-100 text-sm mb-2 tracking-wide">SALDO ATUAL</div>
          <div className="text-4xl text-emerald-400 mb-1">{credits.toLocaleString()}</div>
          <div className="text-emerald-200 text-sm">créditos</div>
        </div>
      </div>
      
      {/* Grid de estatísticas */}
      <div className="space-y-4 mb-6">
        <div className="text-center">
          <div className="bg-gradient-to-b from-blue-900/40 to-blue-950/40 rounded-xl p-6 border border-blue-500/20 shadow-lg">
            <div className="text-4xl text-blue-300 mb-2">{totalSpins.toLocaleString()}</div>
            <div className="text-sm text-blue-200 uppercase tracking-widest">Jogadas</div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-gradient-to-b from-orange-900/40 to-orange-950/40 rounded-xl p-6 border border-orange-500/20 shadow-lg">
            <div className="text-4xl text-orange-300 mb-2">{totalWins.toLocaleString()}</div>
            <div className="text-sm text-orange-200 uppercase tracking-widest">Vitórias</div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-gradient-to-b from-yellow-900/40 to-amber-950/40 rounded-xl p-6 border border-yellow-500/20 shadow-lg">
            <div className="text-4xl text-yellow-300 mb-2">{jackpots.toLocaleString()}</div>
            <div className="text-sm text-yellow-200 uppercase tracking-widest">Jackpots</div>
          </div>
        </div>
      </div>
      
      {/* Taxa de vitória */}
      <div className="text-center pt-4 border-t border-zinc-700/50">
        <div className="text-sm text-zinc-400 mb-1">Taxa de Vitória</div>
        <div className="text-xl text-amber-400">{winRate}%</div>
      </div>
    </div>
  );
}