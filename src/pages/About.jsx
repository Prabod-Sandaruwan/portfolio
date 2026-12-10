import React from 'react';
import { motion as Motion } from 'framer-motion';
import Hero3DBackground from '../components/Hero3DBackground';
import './About.css';

const FRONTEND_ITEMS = [
  { name: 'React', icon: 'hub', accent: 'text-blue' },
  { name: 'Qt', icon: 'widgets', accent: 'text-ice' },
  { name: 'PHP', icon: 'php', accent: 'text-ice' },
  { name: 'MySQL', icon: 'database', accent: 'text-blue' },
  { name: 'OpenCV', icon: 'visibility', accent: 'text-blue' },
  { name: 'MariaDB', icon: 'storage', accent: 'text-amber' },
  { name: 'Markdown', icon: 'article', accent: 'text-muted' },
  { name: 'Matplotlib', icon: 'monitoring', accent: 'text-amber' },
  { name: 'JavaScript', icon: 'javascript', accent: 'text-amber' },
  { name: 'HTML5', icon: 'html', accent: 'text-orange' },
  { name: 'Flask', icon: 'science', accent: 'text-muted' },
  { name: 'CSS3', icon: 'css', accent: 'text-blue' },
  { name: 'Framer Motion', icon: 'animation', accent: 'text-ice' },
  { name: 'C', icon: 'code', accent: 'text-muted' },
  { name: 'Bootstrap', icon: 'grid_view', accent: 'text-ice' },
  { name: 'React Router', icon: 'alt_route', accent: 'text-amber' },
  { name: 'Next.js', icon: 'bolt', accent: 'text-bright' },
];

const DEVTOOL_ITEMS = [
  { name: 'Vite', icon: 'electric_bolt', accent: 'text-amber' },
  { name: 'VS Code', icon: 'terminal', accent: 'text-blue' },
  { name: 'Ubuntu', icon: 'dns', accent: 'text-orange' },
  { name: 'Postman', icon: 'send', accent: 'text-orange' },
  { name: 'npm', icon: 'inventory_2', accent: 'text-amber' },
  { name: 'Netlify', icon: 'cloud_upload', accent: 'text-blue' },
  { name: 'Jupyter', icon: 'analytics', accent: 'text-amber' },
  { name: 'Google Colab', icon: 'functions', accent: 'text-amber' },
  { name: 'GitHub', icon: 'commit', accent: 'text-bright' },
  { name: 'Firefox', icon: 'public', accent: 'text-orange' },
  { name: 'Figma', icon: 'design_services', accent: 'text-amber' },
  { name: 'Devicon', icon: 'deployed_code', accent: 'text-ice' },
  { name: 'Anaconda', icon: 'psychology', accent: 'text-ice' },
  { name: 'Codex', icon: 'auto_awesome', accent: 'text-ice' },
  { name: 'GitHub Copilot', icon: 'smart_toy', accent: 'text-ice' },
  { name: 'IntelliJ IDEA', icon: 'integration_instructions', accent: 'text-blue' },
  { name: 'Packet Tracer', icon: 'lan', accent: 'text-blue' },
];

function handleCardPointerMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rx = ((y / rect.height) - 0.5) * -7;
  const ry = ((x / rect.width) - 0.5) * 8;
  card.style.setProperty('--mx', `${((x / rect.width) * 100).toFixed(1)}%`);
  card.style.setProperty('--my', `${((y / rect.height) * 100).toFixed(1)}%`);
  card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
}

function handleCardPointerLeave(e) {
  e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
}

export default function About() {
  const frontendTrack = [...FRONTEND_ITEMS, ...FRONTEND_ITEMS];
  const devtoolTrack = [...DEVTOOL_ITEMS, ...DEVTOOL_ITEMS];

  return (
    <div id="about-shell" className="about-shell">
      <div className="about-ambient-glow" aria-hidden="true" />
      <Hero3DBackground />

      <main className="about-main">
        {/* Section 1: A Little Bit About Me */}
        <section id="about" className="about-hero-section">
          <div className="about-grid">
            <div className="about-left-col">
              <Motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
                className="about-header"
              >
                <h1 className="about-title">
                  A little bit <span>about me</span>
                </h1>
                <p className="about-subtitle">Who I am and what I do.</p>
              </Motion.div>

              <Motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.09, ease: [0.2, 0, 0, 1] }}
                className="story-card-3d"
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <div className="story-card-head">
                  <span className="status-dot-anim dot-blue" />
                  <h2 className="story-card-label label-blue">Who I Am</h2>
                </div>
                <p className="story-card-body">
                  I&apos;m Sandaruwan, a BSc ICT undergraduate based in Colombo, Sri Lanka, focused on React and modern front-end development. I&apos;m passionate about building clean, minimal, and user-friendly interfaces while continuously improving my technical and design skills.
                </p>
              </Motion.article>

              <Motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.2, 0, 0, 1] }}
                className="story-card-3d"
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <div className="story-card-head">
                  <span className="status-dot-anim dot-amber" />
                  <h2 className="story-card-label label-amber">What I Do</h2>
                </div>
                <p className="story-card-body">
                  I&apos;m a trainee developer and BSc ICT student based in Colombo, Sri Lanka. During my incubation period, I worked on an e-signature platform while strengthening my skills in React, JavaScript (ES6+), and CSS. I&apos;ve built personal projects including a full-stack expense tracker, mini inventory system, weather app, and recipe book. I also have a foundation in C++ and Qt. I focus on writing clean, maintainable code and building simple, user-friendly interfaces.
                </p>
              </Motion.article>

              <Motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.27, ease: [0.2, 0, 0, 1] }}
                className="story-card-3d"
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
              >
                <div className="story-card-head">
                  <span className="status-dot-anim dot-ice" />
                  <h2 className="story-card-label label-ice">What I Did</h2>
                </div>
                <p className="story-card-body">
                  Although I&apos;m still learning and growing as a front-end developer, my personal projects have given me hands-on experience in building clean and user-friendly interfaces. This journey has helped me develop a strong sense of design and attention to detail, enabling me to create web applications that are both functional and visually appealing.
                </p>
              </Motion.article>

              <div id="contact" className="about-cta-row">
                <div className="about-signature-wrap">
                  <span className="about-closing-text">Let&apos;s build something great,</span>
                  <img src="/sign.png" alt="Sandaru" className="about-sign-img" />
                </div>

                <a href="mailto:sandaruwanhapudeniya@gmail.com" className="about-contact-btn">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">mail</span>
                  <span>Get in touch</span>
                </a>
              </div>
            </div>

            <div className="about-right-spacer" aria-hidden="true" />
          </div>
        </section>

        {/* Section 2: Tools & Technologies (Dual-Row Infinite Marquee) */}
        <section id="tools" className="about-tools-section">
          <div className="about-tools-header">
            <h2 className="about-tools-title">Tools &amp; Technologies</h2>
            <p className="about-tools-desc">
              I love using so many tools to make my work easier. Here are some of them.
            </p>
          </div>

          <div className="marquee-stage">
            <div className="marquee-group">
              <div className="marquee-meta">
                <span className="marquee-meta-label label-ice">Frontend &amp; Backend</span>
                <span className="marquee-meta-count">17 Technologies</span>
              </div>
              <div className="marquee-mask">
                <div className="marquee-track-left">
                  {frontendTrack.map((item, idx) => (
                    <div key={`fe-${item.name}-${idx}`} className="marquee-pill">
                      <span className={`material-symbols-outlined marquee-pill-icon ${item.accent}`} aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="marquee-pill-name">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="marquee-group">
              <div className="marquee-meta">
                <span className="marquee-meta-label label-amber">Development Tools</span>
                <span className="marquee-meta-count">17 Tools</span>
              </div>
              <div className="marquee-mask">
                <div className="marquee-track-right">
                  {devtoolTrack.map((item, idx) => (
                    <div key={`dt-${item.name}-${idx}`} className="marquee-pill">
                      <span className={`material-symbols-outlined marquee-pill-icon ${item.accent}`} aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="marquee-pill-name">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
