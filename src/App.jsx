import { lazy, Suspense, useEffect, useState } from 'react'
import './App.css'
import './pages/pages.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Nav from './components/Nav'

const CustomCursor = lazy(() => import('./components/CustomCursor'))
const About = lazy(() => import('./pages/About'))
const Work = lazy(() => import('./pages/Work'))
const Learning = lazy(() => import('./pages/Learning'))
const Connect = lazy(() => import('./pages/Connect'))

function RouteReady({ children }) {
  useEffect(() => {
    window.dispatchEvent(new Event('portfolio:route-ready'))
  }, [])

  return children
}

function DeferredCursor() {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined

    let idleCallback
    const delay = window.setTimeout(() => {
      if ('requestIdleCallback' in window) {
        idleCallback = window.requestIdleCallback(() => setShouldLoad(true), { timeout: 1000 })
      } else {
        setShouldLoad(true)
      }
    }, 1200)

    return () => {
      window.clearTimeout(delay)
      if (idleCallback) window.cancelIdleCallback(idleCallback)
    }
  }, [])

  return shouldLoad ? (
    <Suspense fallback={null}>
      <CustomCursor />
    </Suspense>
  ) : null
}

function App() {
  return (
    <BrowserRouter>
        <DeferredCursor />
        <header>
          <Nav />
        </header>
        <main>
          <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
            <Routes>
              <Route path="/" element={<RouteReady><Home /></RouteReady>} />
              <Route path="/about" element={<RouteReady><About /></RouteReady>} />
              <Route path="/work" element={<RouteReady><Work /></RouteReady>} />
              <Route path="/learning" element={<RouteReady><Learning /></RouteReady>} />
              <Route path="/connect" element={<RouteReady><Connect /></RouteReady>} />
            </Routes>
          </Suspense>
        </main>
        <footer id='footer'>
       
        <div className="footer_head">
          
          <div className="footer_logo_div">
            <a className="footer_logo" href="/" aria-label="home">
              <span className="logo-brackets">[</span>
              <span className="logo-char">PS</span>
              <span className="logo-brackets">]</span>
            </a>
          </div>
          <div className="footer_text">
                <div className="footer_links">
                  <p className="footer_link_title">Links</p>
                  <a href="/about">About</a>
                  <a href="/work">Work</a>
                  <a href="/learning">Learning</a>
                  <a href="/connect">Connect</a>
                </div>
                <div className="footer_otherwise">
                  <p className="footer_otherwise_title">Otherwise</p>
                  <a href="mailto:sandaruwanhapudeniya@gmail.com">Email</a>
                  <a href="https://www.linkedin.com/in/sandaruwan-hapudeniya">LinkedIn</a>
                  <a href="https://github.com/Prabod-Sandaruwan">GitHub</a>
                  <a href="facebook.com">Facebook</a>
                </div>
          </div>
        </div>
        <div className="footer_bottom">
          <p className="rights">© 2026 Prabod Sandaruwan. All rights reserved.</p>
          <p className="update-date">Last updated: 26 September 2026</p>
        </div>
         <img src="footer-g.svg" alt="" id="footer_img" loading="lazy" aria-hidden="true" />
        </footer>
    </BrowserRouter>
  )
}

export default App