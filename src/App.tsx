import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header className="hero">
        <h1>reporepo</h1>
        <p className="tagline">A minimal Vite + React + TypeScript app deployed with GitHub Pages.</p>
        <div className="actions">
          <a className="btn" href="https://github.com/jokedud/reporepo" target="_blank" rel="noreferrer">
            View repository
          </a>
        </div>
      </header>

      <main>
        <section className="card">
          <h2>Getting started</h2>
          <p>
            This is a simple, static site. Push changes to the main branch and GitHub Actions will rebuild and
            redeploy automatically.
          </p>
          <div className="counter">
            <button className="btn" onClick={() => setCount((c) => c + 1)}>You clicked me {count} times</button>
          </div>
        </section>

        <section className="card muted">
          <h2>Placeholder section</h2>
          <p>
            Use this area to add content or links later. The project is intentionally minimal to keep the bundle small
            and loading fast.
          </p>
        </section>
      </main>

      <footer className="footer">
        <small>
          Built with <a href="https://vitejs.dev/" target="_blank" rel="noreferrer">Vite</a> and{' '}
          <a href="https://react.dev/" target="_blank" rel="noreferrer">React</a>.
        </small>
      </footer>
    </div>
  )
}

export default App
