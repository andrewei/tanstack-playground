import { createFileRoute } from '@tanstack/react-router'
import { Crown, Gift, Sparkles, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/gift/')({ component: App })

function App() {
  const [cats, setCats] = useState<Array<{ id: number; left: number; animationDuration: number }>>([])
  const [spiders, setSpiders] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number }>>([])
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    // Generate cats
    const newCats = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 15 + Math.random() * 10,
    }))
    setCats(newCats)

    // Generate spiders
    const newSpiders = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
    }))
    setSpiders(newSpiders)

    // Animate spiders
    const spiderInterval = setInterval(() => {
      setSpiders(prev => prev.map(spider => {
        let newX = spider.x + spider.vx
        let newY = spider.y + spider.vy
        let newVx = spider.vx
        let newVy = spider.vy

        // Bounce off walls
        if (newX <= 0 || newX >= window.innerWidth) {
          newVx = -newVx
          newX = Math.max(0, Math.min(window.innerWidth, newX))
        }
        if (newY <= 0 || newY >= window.innerHeight) {
          newVy = -newVy
          newY = Math.max(0, Math.min(window.innerHeight, newY))
        }

        // Random direction change
        if (Math.random() < 0.02) {
          newVx = (Math.random() - 0.5) * 3
          newVy = (Math.random() - 0.5) * 3
        }

        return { ...spider, x: newX, y: newY, vx: newVx, vy: newVy }
      }))
    }, 50)

    // Generate sparkles on interval
    const sparkleInterval = setInterval(() => {
      const newSparkle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }
      setSparkles(prev => [...prev, newSparkle])
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== newSparkle.id))
      }, 2000)
    }, 300)

    return () => {
      clearInterval(spiderInterval)
      clearInterval(sparkleInterval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-red-950 via-amber-950 to-yellow-900 relative overflow-hidden">
      {/* Royal golden overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 via-amber-600/20 to-yellow-700/10 animate-shimmer-slow" />
      
      {/* Animated golden particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Sparkles */}
      {sparkles.map(sparkle => (
        <Sparkles
          key={sparkle.id}
          className="absolute text-yellow-300 animate-sparkle-burst pointer-events-none"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
          }}
        />
      ))}

      {/* Animated cats */}
      {cats.map(cat => (
        <div
          key={cat.id}
          className="absolute text-6xl animate-cat-walk pointer-events-none"
          style={{
            bottom: '0',
            left: `${cat.left}%`,
            animationDuration: `${cat.animationDuration}s`,
            animationDelay: `${cat.id * 2}s`,
          }}
        >
          🐱
        </div>
      ))}

      {/* Roaming spiders */}
      {spiders.map(spider => (
        <div
          key={spider.id}
          className="absolute text-3xl transition-all duration-100 ease-linear pointer-events-none animate-spider-wiggle"
          style={{
            left: `${spider.x}px`,
            top: `${spider.y}px`,
            transform: `rotate(${Math.atan2(spider.vy, spider.vx) * 180 / Math.PI}deg)`,
          }}
        >
          🕷️
        </div>
      ))}

      {/* Royal decorative elements */}
      <div className="absolute top-10 left-10 animate-float-slow">
        <Crown className="w-16 h-16 text-yellow-400 animate-rotate-slow" />
      </div>
      <div className="absolute top-10 right-10 animate-float-slow" style={{ animationDelay: '1s' }}>
        <Crown className="w-16 h-16 text-yellow-400 animate-rotate-slow" />
      </div>
      <div className="absolute bottom-10 left-1/4 animate-float-slow" style={{ animationDelay: '2s' }}>
        <Star className="w-12 h-12 text-yellow-300 animate-spin-slow" />
      </div>
      <div className="absolute bottom-10 right-1/4 animate-float-slow" style={{ animationDelay: '3s' }}>
        <Star className="w-12 h-12 text-yellow-300 animate-spin-slow" />
      </div>

      <section className="relative py-20 px-6 text-center overflow-hidden">
        {/* Luxury border frame */}
        <div className="absolute inset-8 border-4 border-yellow-500/30 rounded-3xl animate-border-glow" />
        <div className="absolute inset-12 border-2 border-yellow-400/20 rounded-2xl" />
        
        <div className="relative max-w-5xl mx-auto">
          <div className="flex flex-col items-center justify-center gap-8 mb-12">
            {/* Royal TanStack Logo */}
            <div className="relative animate-float-logo">
              <div className="absolute inset-0 bg-yellow-400/30 blur-3xl animate-pulse-glow" />
              <img
                src="/tanstack-circle-logo.png"
                alt="TanStack Logo"
                className="relative w-32 h-32 md:w-40 md:h-40 animate-rotate-3d"
              />
              <Crown className="absolute -top-8 left-1/2 -translate-x-1/2 w-12 h-12 text-yellow-300 animate-crown-bounce" />
            </div>
            
            {/* Presidential Title */}
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 [letter-spacing:-0.05em] animate-title-glow relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 bg-clip-text text-transparent blur-xl opacity-50 animate-text-glow" />
              <span className="relative drop-shadow-[0_0_30px_rgba(251,191,36,0.8)]">
                🎁 JulegaveSiden 🎁
              </span>
            </h1>
            
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent animate-fade-in-up">
              ✨ The Royal Gift Selection ✨
            </div>
          </div>
          
          <p className="text-2xl md:text-3xl text-yellow-200/90 mb-12 font-serif italic animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            "Sykt kult at du er her! Velg din gave med visdom og eleganse." 
            <span className="block mt-2 text-lg text-yellow-300/70">- The Gift Council</span>
          </p>
        </div>
      </section>

      {/* Presidential Gift List */}
      <div className="relative max-w-6xl mx-auto px-6 pb-20">
        <div className="relative">
          {/* Decorative lines */}
          <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-shimmer" />
          
          <ul className="relative flex flex-col items-center gap-8 py-12">
            {/* Gift Card - PREMIUM */}
            <li className="w-full max-w-2xl group animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <a 
                href="/gift/claim/gavekort" 
                className="relative block p-8 bg-gradient-to-br from-yellow-500/20 via-amber-600/20 to-yellow-700/20 backdrop-blur-sm rounded-2xl border-2 border-yellow-400/50 shadow-2xl hover:shadow-yellow-500/50 transition-all duration-500 hover:scale-105 hover:border-yellow-300 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-300/20 to-yellow-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="text-6xl animate-bounce-gift">💳</div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold text-yellow-200 mb-2 flex items-center gap-3">
                        Gavekort!
                        <Crown className="w-8 h-8 text-yellow-400 animate-wiggle" />
                        <span className="text-sm px-3 py-1 bg-yellow-400 text-yellow-950 rounded-full font-black animate-pulse">PREMIUM</span>
                      </h3>
                      <p className="text-yellow-300/80 text-lg">The Presidential Choice - Maximum Value!</p>
                    </div>
                  </div>
                  <Sparkles className="w-12 h-12 text-yellow-400 animate-spin-slow" />
                </div>
              </a>
            </li>

            {/* Coffee - STANDARD */}
            <li className="w-full max-w-2xl group animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
              <a 
                href="/gift/claim/kaffe" 
                className="relative block p-8 bg-gradient-to-br from-stone-600/20 via-stone-700/20 to-stone-800/20 backdrop-blur-sm rounded-2xl border-2 border-stone-500/50 shadow-xl hover:shadow-stone-500/50 transition-all duration-500 hover:scale-105 hover:border-stone-400 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-stone-400/0 via-stone-300/10 to-stone-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="text-6xl animate-coffee-steam">☕</div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold text-stone-200 mb-2 flex items-center gap-3">
                        En kopp kaffe!
                        <span className="text-sm px-3 py-1 bg-stone-500 text-stone-100 rounded-full font-semibold">OK</span>
                      </h3>
                      <p className="text-stone-300/70 text-lg">A modest, caffeinated option</p>
                    </div>
                  </div>
                  <Gift className="w-10 h-10 text-stone-400 animate-pulse-slow" />
                </div>
              </a>
            </li>

            {/* Water - BUDGET */}
            <li className="w-full max-w-2xl group animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
              <a 
                href="/gift/claim/vann" 
                className="relative block p-8 bg-gradient-to-br from-cyan-600/10 via-blue-700/10 to-cyan-800/10 backdrop-blur-sm rounded-2xl border-2 border-cyan-600/30 shadow-lg hover:shadow-cyan-600/30 transition-all duration-500 hover:scale-105 hover:border-cyan-500 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-300/10 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="text-6xl animate-water-wobble">💧</div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold text-cyan-200/70 mb-2 flex items-center gap-3">
                        Et glass vann!
                        <span className="text-sm px-3 py-1 bg-cyan-700/50 text-cyan-200 rounded-full font-light">BUDGET</span>
                      </h3>
                      <p className="text-cyan-300/50 text-lg">Hydration on a budget... very budget</p>
                    </div>
                  </div>
                  <Gift className="w-10 h-10 text-cyan-500/50 animate-pulse-slow" />
                </div>
              </a>
            </li>
          </ul>

          {/* Bottom decorative line */}
          <div className="absolute left-0 right-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-shimmer" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Presidential Footer */}
      <footer className="relative text-center pb-12 text-yellow-400/60 text-sm animate-fade-in" style={{ animationDelay: '1.2s' }}>
        <p className="font-serif italic">🐱 Protected by the Royal Cats & Spiders 🕷️</p>
        <p className="mt-2">© 2025 JulegaveSiden - All Rights Reserved</p>
      </footer>

      {/* CSS Animations */}
      <style>{`
        @keyframes cat-walk {
          0% { transform: translateX(-100px); }
          50% { transform: translateX(calc(100vw + 100px)) scaleX(-1); }
          51% { transform: translateX(calc(100vw + 100px)) scaleX(1); }
          100% { transform: translateX(-100px); }
        }
        
        @keyframes spider-wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }
        
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
        }
        
        @keyframes sparkle-burst {
          0% { transform: scale(0) rotate(0deg); opacity: 1; }
          50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
          100% { transform: scale(0) rotate(360deg); opacity: 0; }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes shimmer-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        
        @keyframes border-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(234, 179, 8, 0.3); }
          50% { box-shadow: 0 0 40px rgba(234, 179, 8, 0.6); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
        
        @keyframes float-logo {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes rotate-3d {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }
        
        @keyframes crown-bounce {
          0%, 100% { transform: translateY(0) translateX(-50%); }
          50% { transform: translateY(-10px) translateX(-50%); }
        }
        
        @keyframes title-glow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.6)); }
          50% { filter: drop-shadow(0 0 40px rgba(251, 191, 36, 1)); }
        }
        
        @keyframes text-glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes bounce-gift {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(10deg); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        
        @keyframes coffee-steam {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(-5px); opacity: 0.8; }
        }
        
        @keyframes water-wobble {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.05) rotate(2deg); }
          75% { transform: scale(0.95) rotate(-2deg); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-cat-walk { animation: cat-walk linear infinite; }
        .animate-spider-wiggle { animation: spider-wiggle 1s ease-in-out infinite; }
        .animate-float-particle { animation: float-particle linear infinite; }
        .animate-sparkle-burst { animation: sparkle-burst 2s ease-out forwards; }
        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
        .animate-rotate-slow { animation: rotate-slow 10s linear infinite; }
        .animate-shimmer-slow { animation: shimmer-slow 3s ease-in-out infinite; }
        .animate-border-glow { animation: border-glow 2s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-float-logo { animation: float-logo 3s ease-in-out infinite; }
        .animate-rotate-3d { animation: rotate-3d 20s linear infinite; }
        .animate-crown-bounce { animation: crown-bounce 1.5s ease-in-out infinite; }
        .animate-title-glow { animation: title-glow 2s ease-in-out infinite; }
        .animate-text-glow { animation: text-glow 2s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-shimmer { animation: shimmer 3s linear infinite; }
        .animate-bounce-gift { animation: bounce-gift 2s ease-in-out infinite; }
        .animate-wiggle { animation: wiggle 1s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 4s linear infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-coffee-steam { animation: coffee-steam 2s ease-in-out infinite; }
        .animate-water-wobble { animation: water-wobble 3s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
      `}</style>
    </div>
  )
}
