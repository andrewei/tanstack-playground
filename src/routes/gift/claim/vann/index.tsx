import { createFileRoute } from '@tanstack/react-router'
import { Droplet, Waves } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/gift/claim/vann/')({ component: App })

function App() {
  const [isRevealed, setIsRevealed] = useState(false)
  const [showWaterDrops, setShowWaterDrops] = useState(false)
  const [waterDrops, setWaterDrops] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([])
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    if (isRevealed) {
      setShowWaterDrops(true)
      // Generate water drops
      const drops = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1,
        duration: 2 + Math.random() * 1.5,
        size: 8 + Math.random() * 12,
      }))
      setWaterDrops(drops)

      setTimeout(() => setShowWaterDrops(false), 6000)
    }
  }, [isRevealed])

  const createRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const newRipple = { id: Date.now(), x, y }
    setRipples(prev => [...prev, newRipple])
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id))
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-cyan-950 relative overflow-hidden">
      {/* Animated water bubbles in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <Droplet
            key={i}
            className="absolute text-cyan-400/20 animate-bubble"
            style={{
              bottom: '-20px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
          />
        ))}
      </div>

      {/* Floating waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Waves className="absolute bottom-0 left-0 w-full h-32 text-cyan-500/10 animate-wave" />
        <Waves className="absolute bottom-0 left-0 w-full h-32 text-blue-500/10 animate-wave-delayed" style={{ animationDelay: '1s' }} />
      </div>

      {/* Water drops falling */}
      {showWaterDrops && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {waterDrops.map((drop) => (
            <div
              key={drop.id}
              className="absolute animate-water-drop"
              style={{
                left: `${drop.left}%`,
                top: '-30px',
                width: `${drop.size}px`,
                height: `${drop.size * 1.3}px`,
                animationDelay: `${drop.delay}s`,
                animationDuration: `${drop.duration}s`,
              }}
            >
              <div className="w-full h-full bg-gradient-to-b from-cyan-300 to-blue-400 rounded-full opacity-70" style={{
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              }} />
            </div>
          ))}
        </div>
      )}

      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute pointer-events-none animate-ripple"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
          }}
        >
          <div className="w-20 h-20 border-2 border-cyan-400/50 rounded-full" />
        </div>
      ))}

      <section className="relative py-20 px-6 text-center flex items-center justify-center min-h-screen">
        <div className="relative max-w-5xl mx-auto">
          {!isRevealed ? (
            <div className="flex flex-col items-center gap-8">
              <h2 className="text-3xl md:text-4xl font-bold text-cyan-300/70 mb-8 animate-water-bounce">
                💧 En mystisk gave? 💧
              </h2>
              
              {/* Water-themed Gift Box */}
              <div className="relative group cursor-pointer" onClick={createRipple}>
                {/* Gift Box Container */}
                <div className="relative w-48 h-48 md:w-56 md:h-56 perspective-1000">
                  {/* Lid with water effect */}
                  <div 
                    className={`absolute inset-x-0 top-0 h-12 bg-gradient-to-br from-cyan-400/80 via-blue-500/80 to-blue-600/80 rounded-t-lg shadow-xl transition-all duration-1000 backdrop-blur-sm ${
                      isRevealed ? 'translate-y-[-80px] rotate-[-10deg]' : ''
                    }`}
                    style={{
                      transformOrigin: 'bottom',
                      boxShadow: '0 5px 30px rgba(34, 211, 238, 0.4)',
                    }}
                  >
                    {/* Watery ribbon on lid */}
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 bg-gradient-to-r from-cyan-300/70 via-blue-400/70 to-cyan-300/70 shadow-lg animate-shimmer" />
                    {/* Water bow */}
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="w-8 h-8 bg-gradient-to-br from-cyan-300 to-blue-500 rounded-full animate-water-wiggle shadow-lg" style={{
                          filter: 'blur(0.5px)',
                        }} />
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Box Body (watery blue) */}
                  <div className="absolute inset-0 top-12 bg-gradient-to-br from-cyan-500/60 via-blue-600/60 to-blue-700/60 rounded-b-lg shadow-xl overflow-hidden backdrop-blur-sm">
                    {/* Water pattern */}
                    <div className="absolute inset-0 animate-water-flow" style={{
                      backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.2) 0%, transparent 50%),
                                       radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15) 0%, transparent 50%),
                                       repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                    }} />
                    
                    {/* Vertical watery ribbon */}
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-b from-cyan-300/60 via-blue-400/60 to-cyan-300/60 shadow-lg animate-shimmer" />
                    
                    {/* Water shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent animate-water-shine" />
                    
                    {/* Water drops on box */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-200/80 rounded-full animate-drip" />
                    <div className="absolute top-8 left-6 w-1.5 h-1.5 bg-cyan-200/80 rounded-full animate-drip" style={{ animationDelay: '0.5s' }} />
                  </div>

                  {/* Droplet icon with animation */}
                  <Droplet className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-cyan-300/70 animate-water-float" />
                </div>
              </div>

              {/* Water-themed Button */}
              <button
                onClick={() => setIsRevealed(true)}
                className="mt-8 px-10 py-4 bg-gradient-to-r from-cyan-500/80 via-blue-500/80 to-blue-600/80 text-white text-xl font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-cyan-500/40 transition-all duration-300 animate-water-pulse relative overflow-hidden group backdrop-blur-sm"
              >
                <span className="relative z-10">Åpne den våte gaven? 💧</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <p className="text-cyan-400/60 text-base mt-4 animate-fade-in">
                Det... det er vel ikke... nei det kan ikke være... 😰
              </p>
            </div>
          ) : (
            <div className="animate-water-reveal">
              <div className="flex flex-col items-center justify-center gap-6 mb-6">
                <div className="text-8xl animate-splash">💧</div>
                <h1 className="text-4xl md:text-6xl font-black text-cyan-200 [letter-spacing:-0.08em] animate-scale-in-water">
                  <span className="text-cyan-300/80 drop-shadow-[0_0_20px_rgba(34,211,238,0.5)] animate-water-glow">
                    Bare hør med Andreas!
                  </span>
                </h1>
                <div className="mt-4 text-2xl md:text-3xl bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-500 bg-clip-text text-transparent animate-slide-up-water">
                  så blir det vann på deg! 💦
                </div>
                <div className="mt-6 text-lg text-cyan-500/60 italic animate-fade-in-delayed">
                  (Ok, dette var virkelig den dårligste gaven... men det er jo sunt! 😅💧)
                </div>
                <div className="mt-4 text-sm text-cyan-600/50">
                  Kanskje du skulle ha valgt gavekort? 🤔
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CSS Animations for water effects */}
      <style>{`
        @keyframes water-drop {
          0% { transform: translateY(-30px) scaleY(1); opacity: 0.8; }
          50% { transform: translateY(50vh) scaleY(1.2); }
          100% { transform: translateY(100vh) scaleY(0.8); opacity: 0; }
        }
        
        @keyframes water-wiggle {
          0%, 100% { transform: rotate(-4deg) scale(1); }
          50% { transform: rotate(4deg) scale(1.1); }
        }
        
        @keyframes water-float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px) rotate(0deg); }
          50% { transform: translate(-50%, -50%) translateY(-8px) rotate(5deg); }
        }
        
        @keyframes water-bounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes water-pulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 4px 20px rgba(34, 211, 238, 0.3); }
          50% { opacity: 0.95; transform: scale(1.03); box-shadow: 0 6px 30px rgba(34, 211, 238, 0.5); }
        }
        
        @keyframes water-reveal {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes scale-in-water {
          from { transform: scale(0.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        @keyframes slide-up-water {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes splash {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        
        @keyframes water-glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(34, 211, 238, 0.5)); }
          50% { filter: drop-shadow(0 0 40px rgba(34, 211, 238, 0.8)); }
        }
        
        @keyframes bubble {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-100vh) scale(1); opacity: 0; }
        }
        
        @keyframes wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes wave-delayed {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }
        
        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
        }
        
        @keyframes water-flow {
          0% { background-position: 0 0; }
          100% { background-position: 100px 100px; }
        }
        
        @keyframes water-shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes shimmer {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        
        @keyframes drip {
          0%, 100% { transform: translateY(0) scaleY(1); }
          50% { transform: translateY(5px) scaleY(1.5); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-delayed {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-water-drop { animation: water-drop linear forwards; }
        .animate-water-wiggle { animation: water-wiggle 2s ease-in-out infinite; }
        .animate-water-float { animation: water-float 3s ease-in-out infinite; }
        .animate-water-bounce { animation: water-bounce 2.5s ease-in-out infinite; }
        .animate-water-pulse { animation: water-pulse 2.5s ease-in-out infinite; }
        .animate-water-reveal { animation: water-reveal 1s ease-out; }
        .animate-scale-in-water { animation: scale-in-water 1s ease-out; }
        .animate-slide-up-water { animation: slide-up-water 1.2s ease-out 0.4s both; }
        .animate-splash { animation: splash 0.6s ease-out; }
        .animate-water-glow { animation: water-glow 2s ease-in-out infinite; }
        .animate-bubble { animation: bubble linear infinite; }
        .animate-wave { animation: wave 8s linear infinite; }
        .animate-wave-delayed { animation: wave-delayed 8s linear infinite; }
        .animate-ripple { animation: ripple 1s ease-out forwards; }
        .animate-water-flow { animation: water-flow 8s linear infinite; }
        .animate-water-shine { animation: water-shine 3s ease-in-out infinite; }
        .animate-shimmer { animation: shimmer 2s ease-in-out infinite; }
        .animate-drip { animation: drip 2s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-fade-in-delayed { animation: fade-in-delayed 1.5s ease-out 0.8s both; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  )
}
