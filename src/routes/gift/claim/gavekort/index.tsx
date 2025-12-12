import { createFileRoute } from '@tanstack/react-router'
import { Gift, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/gift/claim/gavekort/')({ component: App })

function App() {
  const [isRevealed, setIsRevealed] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [confettiPieces, setConfettiPieces] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])

  useEffect(() => {
    if (isRevealed) {
      setShowConfetti(true)
      // Generate confetti pieces
      const pieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 2,
      }))
      setConfettiPieces(pieces)

      setTimeout(() => setShowConfetti(false), 4000)
    }
  }, [isRevealed])

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-pink-900 to-red-900 relative overflow-hidden">
      {/* Animated background sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-yellow-300/30 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {confettiPieces.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-3 h-3 rounded-full animate-confetti"
              style={{
                left: `${piece.left}%`,
                top: '-20px',
                backgroundColor: ['#fbbf24', '#ef4444', '#3b82f6', '#8b5cf6', '#10b981'][Math.floor(Math.random() * 5)],
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      <section className="relative py-20 px-6 text-center flex items-center justify-center min-h-screen">
        <div className="relative max-w-5xl mx-auto">
          {!isRevealed ? (
            <div className="flex flex-col items-center gap-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-bounce-slow">
                🎁 Du har mottatt en gave! 🎁
              </h2>
              
              {/* Gift Box */}
              <div className="relative group cursor-pointer">
                {/* Gift Box Container */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 perspective-1000">
                  {/* Lid */}
                  <div 
                    className={`absolute inset-x-0 top-0 h-16 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-t-lg shadow-2xl transition-all duration-700 ${
                      isRevealed ? 'translate-y-[-100px] rotate-[-15deg]' : ''
                    }`}
                    style={{
                      transformOrigin: 'bottom',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                    }}
                  >
                    {/* Ribbon on lid (horizontal) */}
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 shadow-lg" />
                    {/* Bow */}
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full animate-wiggle shadow-lg" />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Box Body */}
                  <div className="absolute inset-0 top-16 bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-b-lg shadow-2xl overflow-hidden">
                    {/* Gift wrap pattern */}
                    <div className="absolute inset-0" style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px),
                                       repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)`
                    }} />
                    
                    {/* Vertical ribbon */}
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-b from-yellow-400 via-yellow-300 to-yellow-400 shadow-lg" />
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
                  </div>

                  {/* Floating gift icon */}
                  <Gift className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/80 animate-float" />
                </div>
              </div>

              {/* Reveal Button */}
              <button
                type="button"
                onClick={() => setIsRevealed(true)}
                className="mt-8 px-12 py-6 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-gray-900 text-2xl font-bold rounded-full shadow-2xl hover:scale-110 hover:shadow-yellow-500/50 transition-all duration-300 animate-pulse-slow relative overflow-hidden group"
              >
                <span className="relative z-10">Åpne Gave!</span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <p className="text-white/70 text-lg mt-4 animate-fade-in">
                Klikk på knappen for å se hva du har fått! ✨
              </p>
            </div>
          ) : (
            <div className="animate-reveal">
              <div className="flex flex-col items-center justify-center gap-6 mb-6">
                <img
                  src="/tanstack-circle-logo.png"
                  alt="TanStack Logo"
                  className="w-24 h-24 md:w-32 md:h-32 animate-spin-slow"
                />
                <h1 className="text-5xl md:text-7xl font-black text-white [letter-spacing:-0.08em] animate-scale-in">
                  <span className="text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.5)] animate-glow">
                    Gavekort 4500 kroner fordelt på dere alle!
                  </span>
                </h1>
                <div className="mt-4 text-3xl md:text-4xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-slide-up">
                  Finn på noe gøy, som i fjor! Det var jo arti! 🎉
                </div>
                <div className="mt-6 text-xl md:text-2xl text-white/90 animate-fade-in">Altså Kjersti, Gjermund, Petter, Sandra, Marte og Sondre</div>
                <div className="mt-2 text-lg md:text-xl text-white/70 italic animate-fade-in">Fra Fredrik og Andreas</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CSS Animations */}
      <style>{`
        @keyframes confetti {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px); }
          50% { transform: translate(-50%, -50%) translateY(-10px); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        
        @keyframes reveal {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes scale-in {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(253, 224, 71, 0.5)); }
          50% { filter: drop-shadow(0 0 40px rgba(253, 224, 71, 0.8)); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-confetti { animation: confetti linear forwards; }
        .animate-wiggle { animation: wiggle 1s ease-in-out infinite; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        .animate-reveal { animation: reveal 0.8s ease-out; }
        .animate-scale-in { animation: scale-in 0.8s ease-out; }
        .animate-slide-up { animation: slide-up 1s ease-out 0.3s both; }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  )
}
