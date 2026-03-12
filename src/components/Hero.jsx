import React from 'react'

const Hero = () => {
    return (
        <section className="home-hero">
            <div className="home-hero__content">
                <h1 className="heading-primary">Hey, My name is Sourav Yadav</h1>
                <div className="home-hero__info">
                    <p className="text-primary">
                       A Result-Oriented React Developer building and managing modern web applications that contribute to the success of digital products.
                    </p>
                </div>
                {/* <div className="home-hero__cta">
                    <a href="#projects" className="btn btn--bg">Projects</a>
                </div> */}
            </div>
            <div className="home-hero__socials">
                <div className="home-hero__social">
                    <a href="https://www.linkedin.com/in/sourav-yadav-78961530a" className="home-hero__social-icon-link" target="_blank" rel="noreferrer">
                        <img
                            src="/assets/png/linkedin-ico.png"
                            alt="icon"
                            className="home-hero__social-icon"
                        />
                    </a>
                </div>
                <div className="home-hero__social">
                    <a href="https://github.com/souravyadav12" className="home-hero__social-icon-link" target="_blank" rel="noreferrer">
                        <img
                            src="/assets/png/github-ico.png"
                            alt="icon"
                            className="home-hero__social-icon"
                        />
                    </a>
                </div>
            </div>
            <div className="home-hero__mouse-scroll-cont">
                <div className="mouse"></div>
            </div>
        </section>
    )
}

export default Hero
