import { Typewriter } from 'react-simple-typewriter';
import './pages.css'

export default function Home() {
    return (
        <section id='home-main-container'>
          <img src="/head-g.svg" alt="" id="head-gradient-image" loading="lazy" aria-hidden="true" />
            <div id="home-hero">
                <div className="home-hero-text">
                    <h1 className="home-hero-title home-hero-item" style={{ '--reveal-delay': '0s' }}>
                      Hi, I'm <span className="home-hero-name">Prabod Sandaruwan</span>
                    </h1>

                    <p className="type-text home-hero-item" style={{ '--reveal-delay': '0.12s' }}>
                        I'm a{' '}
                        <span className="home-hero-typewriter" style={{display:'inline-block'}}>
                            <Typewriter
                                words={['Front-End Developer', 'BSc Undergraduate', 'React Developer']}
                                loop={true}
                                cursor
                                cursorStyle="|"
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                                cursorColor="white"
                            />
                        </span>
                    </p>

                    <p className="home-hero-subtitle home-hero-item" style={{ '--reveal-delay': '0.24s' }}>
                        I’m a Front-End Developer in training, building modern and responsive web applications while learning and growing my skills.
                    </p>

                    <a
                        className="home-hero-button home-hero-item"
                        style={{ '--reveal-delay': '0.36s' }}
                        aria-label="See my resume"
                        href='https://drive.google.com/file/d/1TmLO9bC5hpCD4k7FovIjoUaFLteH45Eq/view?usp=drive_link'
                        target="_blank"
                    >
                        See my resume
                    </a>
                </div>

                <div className="home-hero-image-container home-hero-image-enter">
                  <div className="home-hero-image-float">
                    <img
                      src="/profile.webp"
                      alt="Profile photo of Prabod Sandaruwan"
                      loading="eager"
                      className="home-hero-img"
                    />
                  </div>
                </div>
            </div>
        </section>
    )
}
