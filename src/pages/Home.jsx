import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';
import Hero3DBackground from '../components/LazyHero3DBackground';
import SpecularButton from '../components/SpecularButton';
import './Home.css';

export default function Home() {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 600px)').matches);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const portraitX = useTransform(smoothProgress, [0, 0.75], ['0vw', '30vw']);
  const portraitScale = useTransform(smoothProgress, [0, 0.75], [1, 1.32]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration) || video.seeking) return;
    const maxTime = video.duration * 0.9;
    video.currentTime = Math.min(maxTime, Math.max(0, latest * maxTime));
  });

  useEffect(() => {
    const media = window.matchMedia('(max-width: 600px)');
    const updateViewport = (event) => setIsMobile(event.matches);
    media.addEventListener('change', updateViewport);
    return () => media.removeEventListener('change', updateViewport);
  }, []);

  return (
    <div
      id="editorial-shell"
      className="editorial-shell"
    >
      <div className="ambient-glow" aria-hidden="true" />
      <Hero3DBackground />

      {/* Section 1: Full-Viewport Editorial Hero */}
      <section id="top" className="editorial-hero">
        <div className="editorial-corners" aria-hidden="true">
          <span>↖</span>
          <span>↗</span>
        </div>

        <div className="editorial-stage">
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-hero-heading"
          >
            <h1 className="editorial-hero-title">DEVELOPER</h1>
            <span className="editorial-hero-subtitle">[Prabod Sandaruwan]</span>
          </Motion.div>
        </div>

        <div className="editorial-portrait-fixed">
          <Motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: portraitX, scale: portraitScale, transformOrigin: 'bottom center' }}
            className="editorial-portrait-wrap"
          >
            {isMobile ? (
              <img
                src="/mid.webp"
                alt="Portrait of Prabod Sandaruwan"
                className="editorial-portrait-mobile-image"
              />
            ) : (
              <video
                ref={videoRef}
                src="/videos/new-vid-scrub.webm"
                muted
                playsInline
                preload="auto"
                className="editorial-portrait-video"
              />
            )}
          </Motion.div>
        </div>

        <div className="editorial-bottom">
          <div className="editorial-bottom-row">
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="editorial-bio"
            >
              <span className="editorial-bio-name">(Prabod Sandaruwan)</span>
              <p className="editorial-bio-text">
                I transform ideas into functional, interactive 3D interfaces that resonate across platforms. My approach is detail-oriented and craft-driven.
              </p>
            </Motion.div>

            <a href="#about" className="editorial-scroll-link">
              <span>Scroll Down</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="editorial-corners" aria-hidden="true">
            <span>↙</span>
            <span>↘</span>
          </div>
        </div>
      </section>

      {/* Section 2: Editorial About Me Preview */}
      <section id="about" className="editorial-about-section">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-about-content"
        >
          <h2 className="editorial-about-title">A little bit about me</h2>

          <div className="editorial-about-blocks">
            <div className="editorial-about-block">
              <p className="editorial-about-desc">
                I’m Sandaruwan, a BSc ICT undergraduate and trainee front-end developer based in Colombo, Sri Lanka 🇱🇰. I focus on React, modern JavaScript, and building clean, minimal, and interactive web interfaces.
              </p>
            </div>
          </div>

          <p className="editorial-about-closing">Let’s build something great,</p>

          <div className="editorial-about-signature">
            <img
              src="/sign.png"
              alt="Sandaru."
              className="editorial-signature-img"
            />
          </div>

          <SpecularButton
            className="home-about-button"
            size="md"
            radius={14}
            tint="#ffffff"
            tintOpacity={0.08}
            blur={8}
            textColor="#e1e2ec"
            lineColor="#adc6ff"
            baseColor="#596578"
            followMouse
            onClick={() => navigate('/about')}
          >
            <span>More about me &amp; tools</span>
            <span aria-hidden="true">→</span>
          </SpecularButton>
        </Motion.div>
      </section>
    </div>
  );
}
