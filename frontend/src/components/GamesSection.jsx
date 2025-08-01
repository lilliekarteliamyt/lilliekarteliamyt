import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Trophy, 
  Star, 
  Play, 
  Coins,
  Target,
  Zap,
  Gift,
  Loader2
} from 'lucide-react';
import { gamesAPI, leaderboardAPI, userAPI } from '../services/api';
import { useToast } from '../hooks/use-toast';

const GamesSection = () => {
  const [games, setGames] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playingGame, setPlayingGame] = useState(null);
  const [userSession, setUserSession] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
    createUserSession();
  }, []);

  const createUserSession = async () => {
    try {
      const session = await userAPI.createSession();
      setUserSession(session);
    } catch (error) {
      console.error('Failed to create user session:', error);
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [gamesData, leaderboardData] = await Promise.all([
        gamesAPI.getGames(),
        leaderboardAPI.getLeaderboard()
      ]);
      
      setGames(gamesData);
      setLeaderboard(leaderboardData.leaderboard);
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePlayGame = async (game) => {
    if (!userSession) {
      toast({
        title: "Error",
        description: "Please wait while we set up your session",
        variant: "destructive",
      });
      return;
    }

    try {
      setPlayingGame(game.id);
      
      // Start game session
      const gameSession = await gamesAPI.playGame(game.id, userSession.user_id);
      
      // Simulate game play (random score between 1000-5000)
      const score = Math.floor(Math.random() * 4000) + 1000;
      const coinsEarned = Math.floor(score / 10); // 1 coin per 10 points
      
      // Complete the game after a short delay
      setTimeout(async () => {
        try {
          const result = await gamesAPI.completeGame(
            gameSession.session_id, 
            score, 
            coinsEarned
          );
          
          toast({
            title: "Game Completed!",
            description: `You scored ${score} points and earned ${coinsEarned} coins! Rank: #${result.leaderboard_position}`,
            variant: "default",
          });
          
          // Refresh leaderboard
          const leaderboardData = await leaderboardAPI.getLeaderboard();
          setLeaderboard(leaderboardData.leaderboard);
          
        } catch (error) {
          toast({
            title: "Error",
            description: "Failed to complete game",
            variant: "destructive",
          });
        } finally {
          setPlayingGame(null);
        }
      }, 2000);
      
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
      setPlayingGame(null);
    }
  };

  if (loading) {
    return (
      <section id="games" className="py-20 px-[7.6923%] bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#00FFD1] mx-auto mb-4" />
          <p className="body-medium text-white/85">Loading games...</p>
        </div>
      </section>
    );
  }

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

        {/* User Session Info */}
        {userSession && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-4 bg-white/5 border border-white/25 px-6 py-3">
              <span className="body-small text-white/85">Playing as: <strong>{userSession.username}</strong></span>
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#00FFD1]" />
                <span className="body-small text-[#00FFD1]">{userSession.total_coins} coins</span>
              </div>
            </div>
          </div>
        )}

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {games.map((game, index) => (
            <div 
              key={game.id} 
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
                  <span>{game.player_count.toLocaleString()} players</span>
                </div>

                {/* Rewards */}
                <div className="flex items-center gap-2 bg-white/5 p-3 border border-white/25">
                  <Coins className="w-4 h-4 text-[#00FFD1]" />
                  <span className="body-small text-white/85">Earn up to {game.max_reward} coins</span>
                </div>

                {/* Play Button */}
                <button 
                  onClick={() => handlePlayGame(game)}
                  disabled={playingGame === game.id}
                  className="w-full btn-primary group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {playingGame === game.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Playing...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Play Now
                    </>
                  )}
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
              Live Leaderboard
            </h3>
            <button 
              onClick={loadData}
              className="btn-secondary"
            >
              Refresh
            </button>
          </div>

          <div className="space-y-3">
            {leaderboard.slice(0, 10).map((player, index) => (
              <div 
                key={player.user_id} 
                className={`flex items-center justify-between p-4 border border-white/25 ${
                  userSession && player.user_id === userSession.user_id 
                    ? "bg-[#00FFD1]/10 border-[#00FFD1]/30" 
                    : "bg-white/5"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 flex items-center justify-center font-semibold ${
                    player.rank <= 3 ? "bg-[#00FFD1] text-black" : "bg-white/10 text-white"
                  }`}>
                    {player.rank}
                  </div>
                  <div>
                    <span className="body-medium">{player.username}</span>
                    {userSession && player.user_id === userSession.user_id && (
                      <span className="ml-2 text-xs text-[#00FFD1]">(You)</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="body-small text-white/70">{player.total_score.toLocaleString()} pts</span>
                  <div className="flex items-center gap-1">
                    <Coins className="w-4 h-4 text-[#00FFD1]" />
                    <span className="body-small text-[#00FFD1]">{player.total_coins.toLocaleString()}</span>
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