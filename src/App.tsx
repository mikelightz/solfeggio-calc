import React from 'react'
import Calculator from './components/Calculator'

function App() {
  return (
    <div className="min-h-screen bg-cosmic-bg text-cosmic-text overflow-hidden relative">
      <div className="fixed inset-0 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2672&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none mix-blend-screen"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-cosmic-bg/80 to-cosmic-bg pointer-events-none"></div>

      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <header className="mb-12 text-center">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-gold via-accent-purple to-accent-teal drop-shadow-lg tracking-tight mb-4">
            HeArt Lightz Solfeggio
          </h1>
          <p className="text-xl md:text-2xl text-cosmic-text/60 font-light tracking-wide">
            Harmonic Frequency Calculator
          </p>
        </header>

        <main className="w-full">
          <Calculator />
        </main>

        <footer className="mt-16 text-cosmic-text/40 text-sm">
          <p>Tuning to the rhythm of the universe.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
