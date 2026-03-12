import { useState } from 'react'
import '../index.css' // Import CSS if needed, though it's global in main.jsx

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className="header">
            <div className="header__content">
                <div className="header__logo-container">
                    <span className="header__logo-sub">Sourav Yadav</span>
                </div>
                <div className="header__main">
                    <ul className="header__links">
                        <li className="header__link-wrapper">
                            <a href="#" className="header__link"> Home </a>
                        </li>
                        <li className="header__link-wrapper">
                            <a href="#about" className="header__link">About </a>
                        </li>
                        {/* <li className="header__link-wrapper">
                            <a href="#projects" className="header__link">
                                Projects
                            </a>
                        </li> */}
                        <li className="header__link-wrapper">
                            <a href="#contact" className="header__link"> Contact </a>
                        </li>
                    </ul>
                    <div className="header__main-ham-menu-cont" onClick={toggleMenu}>
                        <img
                            src="/assets/svg/ham-menu.svg"
                            alt="hamburger menu"
                            className={`header__main-ham-menu ${isMenuOpen ? 'd-none' : ''}`}
                        />
                        <img
                            src="/assets/svg/ham-menu-close.svg"
                            alt="hamburger menu close"
                            className={`header__main-ham-menu-close ${isMenuOpen ? '' : 'd-none'}`}
                        />
                    </div>
                </div>
            </div>
            <div className={`header__sm-menu ${isMenuOpen ? 'header__sm-menu--active' : ''}`}>
                <div className="header__sm-menu-content">
                    <ul className="header__sm-menu-links">
                        <li className="header__sm-menu-link">
                            <a href="#" onClick={closeMenu}> Home </a>
                        </li>

                        <li className="header__sm-menu-link">
                            <a href="#about" onClick={closeMenu}> About </a>
                        </li>

                        <li className="header__sm-menu-link">
                            <a href="#projects" onClick={closeMenu}> Projects </a>
                        </li>

                        <li className="header__sm-menu-link">
                            <a href="#contact" onClick={closeMenu}> Contact </a>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}

export default Header
