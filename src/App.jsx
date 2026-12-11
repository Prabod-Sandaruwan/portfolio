import React, { lazy, Suspense, useLayoutEffect } from 'react'
import './App.css'
import './pages/pages.css'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import CustomCursor from './components/CustomCursor'
import About from './pages/About'

const Home = lazy(() => import('./pages/Home').catch(() => ({ default: () => <div className="route-error" role="alert">This page could not load. Refresh to try again.</div> })))
const Work = lazy(() => import('./pages/Work').catch(() => ({ default: () => <div className="route-error" role="alert">This page could not load. Refresh to try again.</div> })))
const Learning = lazy(() => import('./pages/Learning').catch(() => ({ default: () => <div className="route-error" role="alert">This page could not load. Refresh to try again.</div> })))
const Connect = lazy(() => import('./pages/Connect').catch(() => ({ default: () => <div className="route-error" role="alert">This page could not load. Refresh to try again.</div> })))

function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CustomCursor />
      <header>
        <Nav />
      </header>
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Work />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/connect" element={<Connect />} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  )
}

export default App
