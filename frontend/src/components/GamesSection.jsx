import React, { useState } from 'react';
import { 
  Gamepad2, 
  Trophy, 
  Star, 
  Play, 
  Coins,
  Target,
  Zap,
  Gift
} from 'lucide-react';
import { mockGames } from '../data/mockData';

const GamesSection = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  const handlePlayGame = (game) => {
    setSelectedGame(game);
    // Mock game play - in real implementation, this would open the actual game
    console.log(`Playing ${game.name}`);
  };

  return (
    <section id="games" className="py-20 px-[7.6923%] bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/25 rounded-none mb-6">
            <Gamepad2 className="w-4 h-4 text-[#00FFD1]" />
            <span className="body-small text-[#00FFD1]">Mobile Games</span>
          </div>
          <h2 className="display-large mb-6">
            Play & 
            <span className="text-[#00FFD1]"> Earn</span>
          </h2>
          <p className="body-large text-white/85 max-w-2xl mx-auto">
            Experience our collection of engaging mobile games while learning about financial markets. 
            Play, compete, and earn rewards!
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mockGames.map((game, index) => (
            <div 
              key={index} 
              className="group bg-white/5 border border-white/25 overflow-hidden hover:bg-white/10 dark-transition dark-hover"
            >
              {/* Game Preview */}
              <div className="relative h-48 bg-gradient-to-br from-[#00FFD1]/20 to-transparent flex items-center justify-center">
                <div className="text-[#00FFD1] text-6xl opacity-50">
                  {game.icon}
                </div>
                {game.featured && (
                  <div className="absolute top-4 right-4 bg-[#00FFD1] text-black px-2 py-1 text-xs font-semibold">
                    FEATURED
                  </div>
                )}
              </div>

              {/* Game Info */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="heading-3">{game.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#00FFD1] fill-current" />
                    <span className="body-small text-white/85">{game.rating}</span>
                  </div>
                </div>

                <p className="body-small text-white/70">{game.description}</p>

                {/* Game Stats */}
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>{game.category}</span>
                  <span>{game.players} players</span>
                </div>

                {/* Rewards */}
                <div className="flex items-center gap-2 bg-white/5 p-3 border border-white/25">
                  <Coins className="w-4 h-4 text-[#00FFD1]" />
                  <span className="body-small text-white/85">Earn up to {game.maxReward} coins</span>
                </div>

                {/* Play Button */}
                <button 
                  onClick={() => handlePlayGame(game)}
                  className="w-full btn-primary group"
                >
                  <Play className="w-4 h-4" />
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Game Features */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center mx-auto">
              <Target className="w-6 h-6 text-[#00FFD1]" />
            </div>
            <h4 className="heading-3">Skill-Based</h4>
            <p className="body-small text-white/70">Games that improve your financial knowledge</p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center mx-auto">
              <Zap className="w-6 h-6 text-[#00FFD1]" />
            </div>
            <h4 className="heading-3">Fast-Paced</h4>
            <p className="body-small text-white/70">Quick games perfect for busy schedules</p>
          </div>

          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center mx-auto">
              <Trophy className="w-6 h-6 text-[#00FFD1]" />
            </div>
            <h4 className="heading-3">Competitive</h4>
            <p className="body-small text-white/70">Leaderboards and tournaments</p>
          </div>

          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-[#00FFD1]/20 border border-[#00FFD1] flex items-center justify-center mx-auto">
              <Gift className="w-6 h-6 text-[#00FFD1]" />
            </div>
            <h4 className="heading-3">Rewarding</h4>
            <p className="body-small text-white/70">Earn real rewards while playing</p>
          </div>
        </div>

        {/* Leaderboard Preview */}
        <div className="bg-white/5 border border-white/25 p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="heading-2 flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[#00FFD1]" />
              Weekly Leaderboard
            </h3>
            <button className="btn-secondary">View All</button>
          </div>

          <div className="space-y-3">
            {[
              { rank: 1, name: "CryptoMaster", score: "15,240", reward: "500" },
              { rank: 2, name: "TradingPro", score: "14,890", reward: "300" },
              { rank: 3, name: "FinanceGuru", score: "14,520", reward: "200" },
              { rank: 4, name: "You", score: "12,100", reward: "100" }
            ].map((player, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-4 border border-white/25 ${
                  player.name === "You" ? "bg-[#00FFD1]/10" : "bg-white/5"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 flex items-center justify-center font-semibold ${
                    player.rank <= 3 ? "bg-[#00FFD1] text-black" : "bg-white/10 text-white"
                  }`}>
                    {player.rank}
                  </div>
                  <span className="body-medium">{player.name}</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="body-small text-white/70">{player.score} pts</span>
                  <div className="flex items-center gap-1">
                    <Coins className="w-4 h-4 text-[#00FFD1]" />
                    <span className="body-small text-[#00FFD1]">{player.reward}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GamesSection;