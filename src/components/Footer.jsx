import React from 'react'

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="main-container">
                <div className="main-footer__upper">
                    <div className="main-footer__row main-footer__row-1">
                        <h2 className="heading heading-sm main-footer__heading-sm">
                            <span>Social</span>
                        </h2>
                        <div className="main-footer__social-cont">
                            <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/sourav-yadav-78961530a">
                                <img
                                    className="main-footer__icon"
                                    src="/assets/png/linkedin-ico.png"
                                    alt="icon"
                                />
                            </a>
                            <a target="_blank" rel="noreferrer" href="https://github.com/souravyadav12">
                                <img
                                    className="main-footer__icon"
                                    src="/assets/png/github-ico.png"
                                    alt="icon"
                                />
                            </a>
                        </div>
                    </div>
                    <div className="main-footer__row main-footer__row-2">
                        <h4 className="heading heading-sm text-lt">Sourav Yadav</h4>
                        <p className="main-footer__short-desc">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit facilis
                            tempora explicabo quae quod deserunt
                        </p>
                    </div>
                </div>

                <div className="main-footer__lower">
                    &copy; Copyright {new Date().getFullYear()}. Made by
                    <a rel="noreferrer" target="_blank" href="https://www.linkedin.com/in/sourav-yadav-78961530a"> Sourav Yadav</a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
