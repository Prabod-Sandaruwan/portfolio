import React from 'react';
import { motion } from 'framer-motion';
import LazyHero3DBackground from '../components/LazyHero3DBackground';
import SpotlightCard from '../components/SpotlightCard';
import './Learning.css';

const courses = [
  { title: 'Developing Back-End Apps with Node.js and Express', date: '2026', institution: 'IBM + Coursera', desc: 'Building back-end applications and REST APIs with Node.js and Express.', icon: 'ibm.png' },
  { title: 'Meta React Specialization', date: '2026', institution: 'Meta + Coursera', desc: 'A comprehensive series covering full-stack React web development.', icon: 'meta.png' },
  { title: 'Advanced React', date: '2026', institution: 'Meta + Coursera', desc: 'Custom hooks, context API, performance optimization, and testing.', icon: 'meta.png' },
  { title: 'React Basics', date: '2026', institution: 'Meta + Coursera', desc: 'React fundamentals, including components, state management, and hooks.', icon: 'meta.png' },
  { title: 'JavaScript Algorithms and Data Structures', date: '2025', institution: 'freeCodeCamp', desc: 'Algorithms, data structures, and core programming concepts in JavaScript.', icon: 'ffc.jpg' },
  { title: 'AI/ML Engineer - Stage 1', date: '2025', institution: 'SLIIT', desc: 'Foundational concepts in artificial intelligence and machine learning.', icon: 'sliit.png' },
  { title: 'Commissioning with APIs', date: '2025', institution: 'CodeSignal', desc: 'Using APIs effectively in web development projects.', icon: 'codesignal.png' },
  { title: 'Introduction to Generative AI', date: '2025', institution: 'Google Cloud Skills Boost', desc: 'Generative AI fundamentals, applications, and ethical considerations.', icon: 'google.png' },
  { title: 'Postman API Fundamentals Student Expert', date: '2025', institution: 'Postman Academy', desc: 'API testing and Postman features through the Student Expert program.', icon: 'postman-original.svg' },
  { title: 'Mastering the DOM API', date: '2025', institution: 'CodeSignal', desc: 'DOM manipulation and event handling in the browser.', icon: 'codesignal.png' },
  { title: 'Introduction to JavaScript', date: '2025', institution: 'CodeSignal', desc: 'JavaScript syntax, fundamentals, and programming concepts.', icon: 'codesignal.png' },
  { title: 'Responsive Web Design', date: '2025', institution: 'freeCodeCamp', desc: 'Responsive layouts using CSS Flexbox and Grid.', icon: 'ffc.jpg' },
  { title: 'Postman API 101', date: '2025', institution: 'IEEE Postman 101 Session', desc: 'An introduction to API testing and Postman features.', icon: 'postman-original.svg' },
  { title: 'Web Design for Beginners', date: '2025', institution: 'University of Moratuwa', desc: 'Web design fundamentals, including HTML, CSS, and JavaScript.', icon: 'uom.png' },
  { title: 'Python for Beginners', date: '2025', institution: 'University of Moratuwa', desc: 'Python fundamentals through a beginner course at CODL.', icon: 'uom.png' },
];

const education = [
  { title: 'BSc in ICT', institution: 'Rajarata University of Sri Lanka', period: '2024 - Current', location: 'Mihintale, Sri Lanka', logo: 'rusl.png', alt: 'Rajarata University logo' },
  { title: 'Secondary Education', institution: 'Kegalu Vidyalaya', period: '2014 - 2022', location: 'Kegalle, Sri Lanka', logo: 'kv.png', alt: 'Kegalu Vidyalaya logo' },
];

const riseIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

export default function Learning() {
  return (
    <section className="learning_container" aria-label="Learning journey">
      <LazyHero3DBackground />
      <div className="learning_ambient" aria-hidden="true" />
      <div className="learning_inner">
        <div className="learning_meta">
          <span className="learning_kicker">Learning journey</span>
          <span className="learning_location"><i aria-hidden="true" /> Colombo, Sri Lanka</span>
        </div>

        <header className="learning_hero">
          <motion.div {...riseIn} className="learning_intro">
            <h1>Curious by nature.<span>Built by learning.</span></h1>
            <p>Education, hands-on experience, and the skills I keep building along the way.</p>
          </motion.div>
          <motion.div {...riseIn} transition={{ ...riseIn.transition, delay: 0.12 }} className="learning_summary" aria-label="Learning overview">
            <div><strong>02</strong><span>Education milestones</span></div>
            <div><strong>01</strong><span>Industry experience</span></div>
            <div><strong>{String(courses.length).padStart(2, '0')}</strong><span>Courses completed</span></div>
          </motion.div>
        </header>

        <section className="learning_section" aria-labelledby="education-heading">
          <div className="learning_section-head">
            <span>01 / Education</span>
            <h2 id="education-heading">Where I learned the foundations</h2>
          </div>
          <div className="education_grid">
            {education.map((item, index) => (
              <motion.article key={item.institution} {...riseIn} transition={{ ...riseIn.transition, delay: index * 0.08 }} className="education_card glass_card">
                <div className="education_logo"><img src={`/${item.logo}`} alt={item.alt} loading="lazy" /></div>
                <div className="education_text">
                  <span className="education_period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p className="education_institution">{item.institution}</p>
                  <p className="education_location">{item.location}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="learning_section" aria-labelledby="experience-heading">
          <div className="learning_section-head">
            <span>02 / Experience</span>
            <h2 id="experience-heading">Learning through real work</h2>
          </div>
          <motion.article {...riseIn} className="experience_card glass_card">
            <div className="experience_logo"><img src="/paymedia.jpg" alt="PayMedia logo" loading="lazy" /></div>
            <div className="experience_text">
              <span className="education_period">2025 Feb - 2026 Aug · Colombo, Sri Lanka</span>
              <h3>Developer <span>at PayMedia</span></h3>
              <p>Worked as a Developer in PayMedia&apos;s incubation program, contributing to an e-signature platform using Node.js, Spring Boot, MySQL, and MinIO.</p>
            </div>
            <span className="experience_tag">Incubation program</span>
          </motion.article>
        </section>

        <section className="learning_section learning_courses" aria-labelledby="courses-heading">
          <div className="learning_section-head learning_courses-head">
            <div><span>03 / Courses &amp; certifications</span><h2 id="courses-heading">Skills in progress</h2></div>
            <p>Short courses and certifications completed throughout my learning journey.</p>
          </div>
          <div className="timeline">
            {courses.map((course, index) => (
              <motion.article
                key={course.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`timeline_item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                <div className={`timeline_icon${course.icon === 'ffc.jpg' ? ' timeline_icon--freecodecamp' : ''}`}><img src={`/${course.icon}`} alt={`${course.institution} logo`} loading="lazy" /></div>
                <SpotlightCard className="timeline_card glass_card">
                  <span className="course_year">{course.date}</span>
                  <h3>{course.title}</h3>
                  <p className="course_institution">{course.institution}</p>
                  <p className="course_description">{course.desc}</p>
                  <span className="course_status"><i aria-hidden="true" /> Completed</span>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
