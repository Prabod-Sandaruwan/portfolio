import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faCheck, faCopy, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import Hero3DBackground from '../components/LazyHero3DBackground';
import './Connect.css';

const EMAIL = 'sandaruwanhapudeniya@gmail.com';
const EMAILJS_PUBLIC_KEY = 'd-mZyK9wTtMI2PKgq';
const EMAILJS_SERVICE_ID = 'portfolio';
const EMAILJS_TEMPLATE_ID = 'template_39qce9c';
let emailJsPromise;

function loadEmailJs() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Email service is only available in a browser.'));
  if (window.emailjs?.sendForm) return Promise.resolve(window.emailjs);
  if (emailJsPromise) return emailJsPromise;

  emailJsPromise = new Promise((resolve, reject) => {
    let script = document.querySelector('script[data-emailjs-sdk]');
    const onLoad = () => {
      if (!window.emailjs?.sendForm) {
        reject(new Error('Email service did not load.'));
        return;
      }
      window.emailjs.init(EMAILJS_PUBLIC_KEY);
      resolve(window.emailjs);
    };
    const onError = () => reject(new Error('Email service could not be reached.'));

    if (!script) {
      script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js';
      script.async = true;
      script.dataset.emailjsSdk = 'true';
      document.head.appendChild(script);
    }
    if (window.emailjs?.sendForm) onLoad();
    else {
      script.addEventListener('load', onLoad, { once: true });
      script.addEventListener('error', onError, { once: true });
    }
  }).catch((error) => {
    emailJsPromise = null;
    throw error;
  });

  return emailJsPromise;
}

function getColomboTime() {
  return new Intl.DateTimeFormat('en-LK', {
    timeZone: 'Asia/Colombo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

export default function Connect() {
  const formRef = useRef(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState(getColomboTime);

  useEffect(() => {
    loadEmailJs().catch(() => undefined);
    const timer = window.setInterval(() => setLocalTime(getColomboTime()), 30_000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus({ type: 'error', text: 'Could not copy the address. Use the email link instead.' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formRef.current || sending) return;
    setSending(true);
    setStatus(null);

    try {
      const emailjs = await loadEmailJs();
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      formRef.current.reset();
      setMessage('');
      setStatus({ type: 'success', text: 'Your note has been sent. Thanks for reaching out!' });
    } catch {
      setStatus({ type: 'error', text: 'Your note could not be sent. Please use the email link to reach me directly.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="connect_container" aria-label="Contact">
      <Hero3DBackground />
      <div className="connect_ambient" aria-hidden="true" />
      <div className="connect_inner">
        <div className="connect_meta">
          <span className="connect_kicker">Contact</span>
          <span className="connect_local-time"><i aria-hidden="true" /> Colombo, LK &middot; {localTime}</span>
        </div>

        <div className="connect_layout">
          <section className="connect_primary" aria-labelledby="connect-title">
            <motion.div
              className="connect_intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <h1 id="connect-title">Let&apos;s build something <span>memorable.</span></h1>
              <div className="connect_email-row">
                <a className="connect_email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button className="copy_email" onClick={handleCopyEmail} type="button" aria-label="Copy email address">
                  <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </motion.div>

            <motion.section
              className="connect_form-card"
              aria-labelledby="form-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            >
              <div className="form_card-heading">
                <h2 id="form-title">Drop a note</h2>
                <span>Front-end &middot; 3D interfaces</span>
              </div>
              <form ref={formRef} onSubmit={handleSubmit} className="contact_form">
                <input type="hidden" name="subject" value="Portfolio contact form" />
                <div className="contact_fields">
                  <label className="contact_field">
                    <span>Name</span>
                    <input name="user_name" type="text" autoComplete="name" placeholder="Your name" maxLength={80} required />
                  </label>
                  <label className="contact_field">
                    <span>Email</span>
                    <input name="user_email" type="email" autoComplete="email" placeholder="you@domain.com" maxLength={160} required />
                  </label>
                  <label className="contact_field contact_field--message">
                    <span className="message_label"><span>Message</span><span>{message.length} / 500</span></span>
                    <textarea
                      name="message"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Tell me about your project, role, or idea..."
                      maxLength={500}
                      rows={4}
                      required
                    />
                  </label>
                </div>
                <div className="form_card-footer">
                  <img src="/sign.png" alt="Sandaru" className="connect_signature" />
                  <button className="send_note" type="submit" disabled={sending}>
                    <span>{sending ? 'Sending...' : 'Send note'}</span>
                    <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
                  </button>
                </div>
                {status && <p className={`form_status form_status--${status.type}`} role="status" aria-live="polite">{status.text}</p>}
              </form>
            </motion.section>
          </section>

          <motion.aside
            className="connect_elsewhere"
            aria-label="Other ways to connect"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
          >
            <p className="elsewhere_label">Elsewhere</p>
            <a href="https://github.com/Prabod-Sandaruwan" target="_blank" rel="noreferrer" className="elsewhere_link">
              <span><strong>GitHub</strong><small>/Prabod-Sandaruwan</small></span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/sandaruwan-hapudeniya" target="_blank" rel="noreferrer" className="elsewhere_link">
              <span><strong>LinkedIn</strong><small>/in/sandaruwan-hapudeniya</small></span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
            </a>
            <Link to="/work" className="elsewhere_link">
              <span><strong>Selected work</strong><small>Projects &amp; experiments</small></span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />
            </Link>
          </motion.aside>
        </div>
        <span className="connect_corner connect_corner--left" aria-hidden="true">&#8601;</span>
        <span className="connect_corner connect_corner--right" aria-hidden="true">&#8600;</span>
      </div>
    </section>
  );
}
