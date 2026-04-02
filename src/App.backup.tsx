import Calculator from './components/Calculator'

function App() {
  return (
    <div className="min-h-screen bg-background-dark text-brand-beige-light overflow-hidden relative font-serif bg-grid-pattern">
      <div className="fixed inset-0 pointer-events-none"></div>
      <div className="fixed inset-0 pointer-events-none"></div>

      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <header className="mb-12 text-center border-b border-brand-red-dark pb-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-gold via-brand-red-bright to-accent-teal drop-shadow-[0_0_15px_rgba(187,36,23,0.8)] tracking-tight mb-4 uppercase" style={{ WebkitTextStroke: '1px #94150d' }}>
            HeArt Lightz Solfeggio
          </h1>
          <p className="text-xl md:text-2xl text-brand-beige-light/80 font-serif tracking-widest uppercase">
            Harmonic Frequency Calculator
          </p>
        </header>

        <main className="w-full">
          <Calculator />
        </main>

        <footer className="mt-16 text-brand-beige-light/60 text-sm font-mono tracking-widest uppercase border-t border-brand-red-dark pt-4 w-full text-center">
          <p>Tuning to the rhythm of the universe.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
