import { createFileRoute } from '@tanstack/react-router'
import { Coffee, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/gift/claim/kaffe/')({ component: App })

function App() {
  const [isRevealed, setIsRevealed] = useState(false)
  const [showSadConfetti, setShowSadConfetti] = useState(false)
  const [sadConfettiPieces, setSadConfettiPieces] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])
  const [coffeeBeans, setCoffeeBeans] = useState<Array<{ id: number; left: number; top: number; delay: number; duration: number }>>([])
  const [steamParticles, setSteamParticles] = useState<Array<{ id: number; left: number }>>([])

  useEffect(() => {
    // Generate floating coffee beans
    const beans = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 6,
    }))
    setCoffeeBeans(beans)

    // Generate steam particles periodically
    const steamInterval = setInterval(() => {
      const newSteam = {
        id: Date.now() + Math.random(),
        left: 45 + Math.random() * 10,
      }
      setSteamParticles(prev => [...prev, newSteam])
      setTimeout(() => {
        setSteamParticles(prev => prev.filter(s => s.id !== newSteam.id))
      }, 3000)
    }, 400)

    return () => clearInterval(steamInterval)
  }, [])

  useEffect(() => {
    if (isRevealed) {
      setShowSadConfetti(true)
      // Generate fewer, slower confetti pieces (it's just coffee...)
      const pieces = Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 3 + Math.random() * 2,
      }))
      setSadConfettiPieces(pieces)

      setTimeout(() => setShowSadConfetti(false), 5000)
    }
  }, [isRevealed])

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-stone-900 via-amber-900 to-stone-950 relative overflow-hidden">
      {/* Fancy gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-stone-800/20 animate-shimmer-overlay" />
      
      {/* Floating coffee beans */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {coffeeBeans.map((bean) => (
          <div
            key={bean.id}
            className="absolute text-4xl opacity-20 animate-float-bean"
            style={{
              top: `${bean.top}%`,
              left: `${bean.left}%`,
              animationDelay: `${bean.delay}s`,
              animationDuration: `${bean.duration}s`,
            }}
          >
            🫘
          </div>
        ))}
      </div>

      {/* Bigger background coffee cups */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={`coffee-${i}`}
            className="absolute text-7xl opacity-5 animate-float-sad"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          >
            ☕
          </div>
        ))}
      </div>

      {/* Rising steam particles */}
      {steamParticles.map((steam) => (
        <div
          key={steam.id}
          className="absolute bottom-1/3 w-3 h-3 bg-stone-400/30 rounded-full animate-steam-rise pointer-events-none blur-sm"
          style={{
            left: `${steam.left}%`,
          }}
        />
      ))}

      {/* Decorative sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <Sparkles
            key={`sparkle-${i}`}
            className="absolute text-amber-400/20 animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Sad Confetti (just brown dots falling slowly) */}
      {showSadConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {sadConfettiPieces.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-2 h-2 rounded-full animate-sad-confetti"
              style={{
                left: `${piece.left}%`,
                top: '-20px',
                backgroundColor: ['#78716c', '#57534e', '#44403c', '#a8a29e'][Math.floor(Math.random() * 4)],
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
              {/* Title with better readability */}
              <div className="relative">
                <div className="absolute inset-0 bg-stone-900/60 blur-2xl" />
                <h2 className="relative text-4xl md:text-5xl font-bold text-amber-100 mb-8 animate-sad-bounce drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                  Du har... en ting? 📦
                </h2>
              </div>
              
              {/* Sad Gift Box - Enhanced */}
              <div className="relative group cursor-pointer">
                {/* Glow effect behind box */}
                <div className="absolute inset-0 bg-amber-600/10 blur-3xl animate-pulse-slow" />
                
                {/* Gift Box Container */}
                <div className="relative w-56 h-56 md:w-72 md:h-72 perspective-1000">
                  {/* Lid */}
                  <div 
                    className={`absolute inset-x-0 top-0 h-16 bg-gradient-to-br from-amber-800 via-stone-700 to-stone-800 rounded-t-xl shadow-2xl transition-all duration-1000 group-hover:shadow-amber-900/50 ${
                      isRevealed ? 'translate-y-[-100px] rotate-[-15deg]' : ''
                    }`}
                    style={{
                      transformOrigin: 'bottom',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                    }}
                  >
                    {/* Enhanced ribbon on lid */}
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 shadow-lg animate-subtle-shimmer" />
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-4 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    
                    {/* Sad bow with more detail */}
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-stone-700 rounded-full animate-sad-wiggle shadow-xl" style={{
                          boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                        }} />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gradient-to-br from-amber-700 to-stone-800 rounded-full" />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-amber-400/50 rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Box Body (enhanced) */}
                  <div className="absolute inset-0 top-16 bg-gradient-to-br from-amber-900/80 via-stone-800 to-stone-900 rounded-b-xl shadow-2xl overflow-hidden border-2 border-amber-950/50">
                    {/* Enhanced wrapping paper pattern */}
                    <div className="absolute inset-0 animate-pattern-shift" style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(251,191,36,0.08) 10px, rgba(251,191,36,0.08) 20px),
                                       repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(0,0,0,0.15) 10px, rgba(0,0,0,0.15) 20px)`
                    }} />
                    
                    {/* Vertical ribbon with shimmer */}
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-b from-amber-700 via-amber-600 to-amber-700 shadow-lg animate-subtle-shimmer" />
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                    
                    {/* Better shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-300/10 via-transparent to-transparent animate-shine-sweep" />
                    
                    {/* Coffee stains */}
                    <div className="absolute top-1/4 right-6 w-8 h-8 bg-amber-950/40 rounded-full blur-sm" />
                    <div className="absolute bottom-1/3 left-8 w-6 h-6 bg-amber-950/30 rounded-full blur-sm" />
                  </div>

                  {/* Sad coffee icon with steam */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Coffee className="w-16 h-16 text-amber-600/80 animate-sad-float drop-shadow-lg" />
                    {/* Steam coming from coffee icon */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-2xl animate-steam-wiggle opacity-40">~</div>
                    <div className="absolute -top-4 left-1/3 text-xl animate-steam-wiggle opacity-30" style={{ animationDelay: '0.3s' }}>~</div>
                    <div className="absolute -top-3 left-2/3 text-xl animate-steam-wiggle opacity-30" style={{ animationDelay: '0.6s' }}>~</div>
                  </div>
                </div>
              </div>

              {/* Enhanced Button */}
              <button
                type="button"
                onClick={() => setIsRevealed(true)}
                className="mt-8 px-12 py-5 bg-gradient-to-r from-amber-800 via-amber-700 to-stone-700 text-amber-50 text-2xl font-bold rounded-full shadow-2xl hover:scale-110 hover:shadow-amber-800/50 transition-all duration-300 animate-sad-pulse relative overflow-hidden group border-2 border-amber-700/50"
              >
                <span className="relative z-10 drop-shadow-md">Åpne... jeg antar? ☕</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>

              <div className="relative mt-4">
                <div className="absolute inset-0 bg-stone-900/60 blur-xl" />
                <p className="relative text-amber-200/80 text-lg font-medium animate-fade-in drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Hmm, føles ikke helt som 4500 kroner... 🤔
                </p>
                <p className="relative text-amber-300/60 text-sm mt-2 italic animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  Men kaffe er jo... nice? 😅
                </p>
              </div>
            </div>
          ) : (
            <div className="animate-sad-reveal">
              {/* Revealed content with better readability */}
              <div className="flex flex-col items-center justify-center gap-8 mb-6">
                {/* Coffee with steam */}
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-600/20 blur-3xl animate-pulse-glow" />
                  <div className="relative text-9xl animate-coffee-bounce">☕</div>
                  {/* Fancy steam effects */}
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={`steam-${i}`}
                      className="absolute text-4xl opacity-60 animate-steam-rise-fancy"
                      style={{
                        left: `${40 + i * 5}%`,
                        bottom: '80%',
                        animationDelay: `${i * 0.2}s`,
                      }}
                    >
                      ☁️
                    </div>
                  ))}
                </div>

                {/* Enhanced text with better contrast */}
                <div className="relative">
                  <div className="absolute inset-0 bg-stone-900/80 blur-3xl" />
                  <h1 className="relative text-5xl md:text-7xl font-black [letter-spacing:-0.08em] animate-scale-in-sad">
                    <span className="text-amber-100 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                      Bare hør med Andreas!
                    </span>
                  </h1>
                  <div className="mt-6 text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent animate-slide-up-sad drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                    så blir det kaffe på deg! ☕
                  </div>
                  <div className="mt-8 text-xl md:text-2xl text-amber-200/90 italic font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                    (Det er jo... litt kult også? Kaffe er gøy! 😅)
                  </div>
                  <div className="mt-4 text-base md:text-lg text-amber-300/70 font-light animate-fade-in-delayed drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                    En kopp om dagen holder... øøh... tretthet borte? 🤷
                    </div>
                </div>

                {/* Coffee beans falling */}
                <div className="flex gap-4 mt-6 text-4xl animate-beans-dance">
                  <span className="animate-bean-bounce" style={{ animationDelay: '0s' }}>🫘</span>
                  <span className="animate-bean-bounce" style={{ animationDelay: '0.2s' }}>🫘</span>
                  <span className="animate-bean-bounce" style={{ animationDelay: '0.4s' }}>🫘</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Enhanced CSS Animations */}
      <style>{`
        @keyframes sad-confetti {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 0.7; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
        
        @keyframes sad-wiggle {
          0%, 100% { transform: rotate(-5deg) scale(1); }
          50% { transform: rotate(5deg) scale(1.1); }
        }
        
        @keyframes sad-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes float-sad {
          0%, 100% { transform: translateY(0px) rotate(-5deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-bean {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
          50% { transform: translateY(-30px) rotate(180deg); opacity: 0.3; }
        }
        
        @keyframes sad-bounce {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        
        @keyframes sad-pulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 8px 30px rgba(0,0,0,0.4); }
          50% { opacity: 0.95; transform: scale(1.05); box-shadow: 0 12px 40px rgba(251,191,36,0.3); }
        }
        
        @keyframes sad-reveal {
          from { opacity: 0; transform: scale(0.8) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        
        @keyframes scale-in-sad {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        @keyframes slide-up-sad {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes coffee-bounce {
          0%, 100% { transform: translateY(0) rotate(-3deg) scale(1); }
          25% { transform: translateY(-15px) rotate(3deg) scale(1.1); }
          50% { transform: translateY(-20px) rotate(-2deg) scale(1.15); }
          75% { transform: translateY(-15px) rotate(2deg) scale(1.1); }
        }
        
        @keyframes steam-rise {
          0% { transform: translateY(0) scale(1); opacity: 0.3; }
          100% { transform: translateY(-100px) scale(0.5); opacity: 0; }
        }
        
        @keyframes steam-rise-fancy {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          50% { transform: translateY(-60px) scale(1); opacity: 0.6; }
          100% { transform: translateY(-120px) scale(1.5); opacity: 0; }
        }
        
        @keyframes steam-wiggle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.4; }
          50% { transform: translateY(-10px) translateX(3px); opacity: 0.6; }
        }
        
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        
        @keyframes shimmer-overlay {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        
        @keyframes subtle-shimmer {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
        }
        
        @keyframes pattern-shift {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        
        @keyframes shine-sweep {
          0% { transform: translateX(-100%) rotate(-10deg); }
          100% { transform: translateX(200%) rotate(-10deg); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1) rotate(0deg); }
          50% { opacity: 0.4; transform: scale(1.3) rotate(180deg); }
        }
        
        @keyframes beans-dance {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes bean-bounce {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-delayed {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        
        .animate-sad-confetti { animation: sad-confetti linear forwards; }
        .animate-sad-wiggle { animation: sad-wiggle 2s ease-in-out infinite; }
        .animate-sad-float { animation: sad-float 4s ease-in-out infinite; }
        .animate-float-sad { animation: float-sad 6s ease-in-out infinite; }
        .animate-float-bean { animation: float-bean linear infinite; }
        .animate-sad-bounce { animation: sad-bounce 2.5s ease-in-out infinite; }
        .animate-sad-pulse { animation: sad-pulse 2.5s ease-in-out infinite; }
        .animate-sad-reveal { animation: sad-reveal 1s ease-out; }
        .animate-scale-in-sad { animation: scale-in-sad 1s ease-out; }
        .animate-slide-up-sad { animation: slide-up-sad 1.2s ease-out 0.4s both; }
        .animate-coffee-bounce { animation: coffee-bounce 2s ease-in-out infinite; }
        .animate-steam-rise { animation: steam-rise 3s ease-out forwards; }
        .animate-steam-rise-fancy { animation: steam-rise-fancy 3s ease-out infinite; }
        .animate-steam-wiggle { animation: steam-wiggle 2s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-shimmer-overlay { animation: shimmer-overlay 4s ease-in-out infinite; }
        .animate-subtle-shimmer { animation: subtle-shimmer 3s ease-in-out infinite; }
        .animate-pattern-shift { animation: pattern-shift 20s linear infinite; }
        .animate-shine-sweep { animation: shine-sweep 8s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
        .animate-beans-dance { animation: beans-dance 1.5s ease-in-out infinite; }
        .animate-bean-bounce { animation: bean-bounce 2s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-fade-in-delayed { animation: fade-in-delayed 1.5s ease-out 1s both; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  )
}
