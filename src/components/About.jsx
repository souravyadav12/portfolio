import React from 'react'

const About = () => {
    const skills = [
        'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Redux', 'Tailwind CSS', 'SASS', 'Bootstrap', 'Material UI', 'Chakra UI', 'Formik', 'RESTful APIs', 'JWT Authentication', 'Jest', 'Integration Testing', 'Unit Testing', 'Prettier', 'Git', 'GitHub', 'Postman', 'Cursor (AI)', 'Antigravity (AI)'
    ]

    return (
        <section id="about" className="about sec-pad">
            <div className="main-container">
                <h2 className="heading heading-sec heading-sec__mb-med">
                    <span className="heading-sec__main">About Me</span>
                    <span className="heading-sec__sub">
                        Here you will find more information about me, what I do, and my current skills mostly in terms of programming and technology
                    </span>
                </h2>
                <div className="about__content">
                    <div className="about__content-main">
                        <h3 className="about__content-title">Get to know me!</h3>
                        <div className="about__content-details">
                            <p className="about__content-details-para">
                                Hey! It's
                                <strong> Sourav Yadav </strong>
                                and I'm a <strong> Frontend Web Developer </strong> located in
                                Haryana. I've done
                                <strong> remote </strong>
                                projects for agencies, consulted for startups, and collaborated
                                with talented people to create
                                <strong> digital products </strong>
                                for both business and consumer use.
                            </p>
                            <p className="about__content-details-para">
                                I'm a bit of a digital product junky. Over the years, I've used
                                hundreds of web and mobile apps in different industries and
                                verticals. Feel free to
                                <strong> contact </strong> me here.
                            </p>
                        </div>
                        <a href="#contact" className="btn btn--med btn--theme dynamicBgClr">Contact</a>
                    </div>
                    <div className="about__content-skills">
                        <h3 className="about__content-title">My Skills</h3>
                        <div className="skills">
                            {skills.map((skill, index) => (
                                <div key={index} className="skills__skill">{skill}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
