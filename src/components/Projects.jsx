import React from 'react'

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Project 1',
            desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic facilis tempora, explicabo quae quod deserunt eius sapiente praesentium.',
            img: '/assets/jpeg/project-mockup-example.jpeg',
            link: '#'
        },
        {
            id: 2,
            title: 'Project 2',
            desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic facilis tempora, explicabo quae quod deserunt eius sapiente praesentium.',
            img: '/assets/jpeg/project-mockup-example.jpeg',
            link: '#'
        },
        {
            id: 3,
            title: 'Project 3',
            desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic facilis tempora, explicabo quae quod deserunt eius sapiente praesentium.',
            img: '/assets/jpeg/project-mockup-example.jpeg',
            link: '#'
        }
    ]

    return (
        <section id="projects" className="projects sec-pad">
            <div className="main-container">
                <h2 className="heading heading-sec heading-sec__mb-bg">
                    <span className="heading-sec__main">Projects</span>
                    <span className="heading-sec__sub">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic facilis
                        tempora explicabo quae quod deserunt eius sapiente
                    </span>
                </h2>

                <div className="projects__content">
                    {projects.map((project) => (
                        <div key={project.id} className="projects__row">
                            <div className="projects__row-img-cont">
                                <img
                                    src={project.img}
                                    alt="Software Screenshot"
                                    className="projects__row-img"
                                    loading="lazy"
                                />
                            </div>
                            <div className="projects__row-content">
                                <h3 className="projects__row-content-title">{project.title}</h3>
                                <p className="projects__row-content-desc">
                                    {project.desc}
                                </p>
                                <a
                                    href={project.link}
                                    className="btn btn--med btn--theme dynamicBgClr"
                                >Case Study</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
