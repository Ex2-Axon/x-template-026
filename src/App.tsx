import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

/* ── Animated counter number ── */
function CounterNum({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'scale(1.45)'
    el.style.color = '#8EDCE6'
    const t = setTimeout(() => {
      el.style.transform = 'scale(1)'
      el.style.color = ''
    }, 200)
    return () => clearTimeout(t)
  }, [value])

  return (
    <span
      ref={ref}
      className="counter-num"
      style={{ transition: 'all 0.2s ease' }}
    >
      {value}
    </span>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* ── Hero section ── */}
      <header>
        <section id="center">
          {/* Badge */}
          <div className="hero-badge animate-in-1">
            <span className="dot" aria-hidden="true" />
            New View
          </div>

          {/* Hero image cluster */}
          <div className="hero animate-in-2" aria-hidden="true">
            <img src={heroImg} className="base" width="150" height="158" alt="Clear Horizon hero illustration" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={viteLogo} className="vite" alt="Vite logo" />
          </div>

          {/* Heading */}
          <div className="hero-heading animate-in-3">
            <h1>CLEAR PERSPECTIVE</h1>
            <div className="horizon-line" aria-hidden="true" />
          </div>

          {/* Subtitle */}
          <p className="subtitle animate-in-4">
            A clean and crisp interface inspired by the serene horizon.
          </p>

          {/* CTA counter button — inspired by Shivaraj-Kolekar send button */}
          <button
            type="button"
            className="counter animate-in-5"
            onClick={() => setCount((c) => c + 1)}
            aria-label={`Explore Clarity — clicked ${count} times`}
          >
            {/* Send arrow SVG from selected component */}
            <svg
              className="counter-icon"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 15 15"
              aria-hidden="true"
            >
              <path
                clipRule="evenodd"
                fillRule="evenodd"
                fill="currentColor"
                d="M1.20308 1.04312C1.00481 0.954998 0.772341 1.0048 0.627577 1.16641C0.482813 1.32802 0.458794 1.56455 0.568117 1.75196L3.92115 7.50002L0.568117 13.2481C0.458794 13.4355 0.482813 13.672 0.627577 13.8336C0.772341 13.9952 1.00481 14.045 1.20308 13.9569L14.7031 7.95693C14.8836 7.87668 15 7.69762 15 7.50002C15 7.30243 14.8836 7.12337 14.7031 7.04312L1.20308 1.04312ZM4.84553 7.10002L2.21234 2.586L13.2689 7.50002L2.21234 12.414L4.84552 7.90002H9C9.22092 7.90002 9.4 7.72094 9.4 7.50002C9.4 7.27911 9.22092 7.10002 9 7.10002H4.84553Z"
              />
            </svg>
            Explore Clarity
            <CounterNum value={count} />
          </button>
        </section>
      </header>

      <div className="divider" aria-hidden="true" />

      {/* ── Documentation & Social ── */}
      <main>
        <nav id="next-steps" aria-label="Resources and community">
          {/* Documentation */}
          <section id="docs">
            <div className="section-icon-wrap" aria-hidden="true">
              <svg className="icon" role="presentation">
                <use href="/icons.svg#documentation-icon" />
              </svg>
            </div>
            <h2>Documentation</h2>
            <p>Your questions, answered</p>
            <ul>
              <li>
                <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                  <img className="logo" src={viteLogo} alt="" />
                  Explore Vite
                </a>
              </li>
              <li>
                <a href="https://react.dev/" target="_blank" rel="noreferrer">
                  <img className="button-icon logo" src={reactLogo} alt="" />
                  Learn More
                </a>
              </li>
            </ul>
          </section>

          {/* Social */}
          <section id="social">
            <div className="section-icon-wrap" aria-hidden="true">
              <svg className="icon" role="presentation">
                <use href="/icons.svg#social-icon" />
              </svg>
            </div>
            <h2>Connect With Us</h2>
            <p>Join the Vite X-Template Community</p>
            <ul>
              <li>
                <a href="https://github.com/Ex2-Axon/x-template" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#github-icon" />
                  </svg>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://discord.gg/8Zeq8VCU" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#discord-icon" />
                  </svg>
                  Discord
                </a>
              </li>
              <li>
                <a href="https://x.com/Microtronic2" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#x-icon" />
                  </svg>
                  X.com
                </a>
              </li>
              <li>
                <a href="https://bsky.app/profile/microtronic.bsky.social" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#bluesky-icon" />
                  </svg>
                  Bluesky
                </a>
              </li>
            </ul>
          </section>
        </nav>
      </main>

      <div className="divider" aria-hidden="true" />

      {/* ── Footer ── */}
      <footer>
        <span className="footer-copy">© 2026 Microtronic. All rights reserved.</span>
        <span className="footer-version">v1.26.0 — Clear Horizon</span>
      </footer>
    </>
  )
}

export default App
