import Calculator from './components/Calculator'

function App() {
  return (
    <div className="min-h-screen bg-background-dark text-brand-beige-light overflow-hidden relative font-serif bg-grid-pattern">
      <div className="fixed inset-0 pointer-events-none"></div>

      <a
        href="https://heartlightz.com/"
        className="absolute top-6 right-6 md:top-8 md:right-8 z-50 cursor-pointer block w-10 h-10 group drop-shadow-md"
        title="Return to HeArt Lightz"
      >
        <div
          className="w-full h-full bg-brand-beige-light opacity-75 group-hover:bg-brand-red-bright group-hover:opacity-75 transition-colors duration-300"
          style={{
            WebkitMaskImage: 'url(/stairs.svg)',
            maskImage: 'url(/stairs.svg)',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center'
          }}
        />
      </a>

      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        <header className="mb-12 text-center border-b border-brand-red-dark pb-8">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red-bright to-accent-purple drop-shadow-[0_0_15px_rgba(187,36,23,0.8)] tracking-tight mb-4 uppercase" style={{ WebkitTextStroke: '0.2px #94150d' }}>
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
