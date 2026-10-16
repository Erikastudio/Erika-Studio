import { useEffect, useState } from 'react'
import './App.css'

const WHATSAPP_NUMBER = '573208355266'

const whatsappMessage = encodeURIComponent(
'Hola, Erika Studio. Quiero información sobre el diseño de una página web.'
)

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`

const projects = [
{
title: 'Abogado Lovat',
category: 'Página web profesional',
description:
'Una página web elegante y profesional para servicios jurídicos, diseñada para transmitir confianza y facilitar el contacto con los clientes.',
image: '/images/abogado1.png',
gallery: [
'/images/abogado1.png',
'/images/abogado2.png',
'/images/abogado3.png',
],
technologies: ['React', 'Diseño web', 'Responsive'],
link: 'https://abogado-lovat.vercel.app/',
},
{
title: 'Barbería Premium',
category: 'Página web para negocios',
description:
'Un diseño moderno para una barbería, con una presentación visual atractiva y una experiencia sencilla para los visitantes.',
image: '/images/barberia1.png',
gallery: [
'/images/barberia1.png',
'/images/barberia2.png',
'/images/barberia3.png',
],
technologies: ['React', 'Diseño web', 'Responsive'],
link: 'https://barberia-premium-rouge.vercel.app/',
},
{
title: 'Luna Studio',
category: 'Diseño web creativo',
description:
'Una propuesta digital delicada y moderna, pensada para presentar una marca con personalidad y una imagen profesional.',
image: '/images/luna1.png',
gallery: [
'/images/luna1.png',
'/images/luna2.png',
'/images/luna3.png',
],
technologies: ['React', 'Diseño web', 'Responsive'],
link: 'https://luna-studio-tw64.vercel.app/',
},
{
title: 'Psicología Premium',
category: 'Página web profesional',
description:
'Una página web serena y acogedora para servicios de psicología, con una presentación clara y una experiencia agradable.',
image: '/images/psicologia1.png',
gallery: ['/images/psicologia1.png', '/images/psicologia2.png'],
technologies: ['React', 'Diseño web', 'Responsive'],
link: 'https://psicologia-premium.vercel.app/',
},
]

function App() {
const [menuOpen, setMenuOpen] = useState(false)

 useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      }
    )

    elements.forEach((element) => {
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
    }
  }, [])

const closeMenu = () => setMenuOpen(false)

return (
<> <header className="navbar"> <a className="logo" href="#inicio" onClick={closeMenu}>
Erika<span>Studio</span> <span className="logo-heart">♡</span> </a>


    <button
      className={`menu-toggle ${menuOpen ? 'menu-toggle-open' : ''}`}
      type="button"
      aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
      aria-expanded={menuOpen}
      aria-controls="navigation-links"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      <span />
      <span />
      <span />
    </button>

    <nav
      id="navigation-links"
      className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}
    >
      <a href="#inicio" onClick={closeMenu}>
        Inicio
      </a>
      <a href="#sobre-mi" onClick={closeMenu}>
        Sobre mí
      </a>
      <a href="#servicios" onClick={closeMenu}>
        Servicios
      </a>
      <a href="#portafolio" onClick={closeMenu}>
        Portafolio
      </a>
      <a
        href="#contacto"
        className="nav-button"
        onClick={closeMenu}
      >
        Contactarme <span>♡</span>
      </a>
    </nav>
  </header>

  <main>
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="eyebrow">♡ DISEÑO WEB CON ESTILO</span>

        <h1>
          Creamos páginas web
          <br />
          <span>que enamoran.</span>
        </h1>

        <p>
          Diseños web elegantes, modernos y estratégicos para marcas y
          negocios que quieren destacar en internet.
        </p>

        <div className="hero-buttons">
          <a href="#portafolio" className="button button-primary">
            Ver mis proyectos ↗
          </a>

          <a href={whatsappLink} className="button button-secondary" target="_blank" rel="noreferrer">
            Hablemos por WhatsApp ♡
          </a>
        </div>

        <div className="hero-note">
          Diseño bonito, experiencias memorables y resultados profesionales.
        </div>
      </div>

      <div className="hero-decoration" aria-hidden="true">
        <div className="decoration-card">
          <span className="decoration-heart">♡</span>
          <span className="decoration-title">Tu marca merece</span>
          <span className="decoration-subtitle">brillar en internet</span>
          <span className="decoration-stars">✧ · ✦ · ✧</span>
        </div>
        <span className="floating-heart heart-one">♡</span>
        <span className="floating-heart heart-two">✧</span>
      </div>
    </section>

    <section className="about section reveal" id="sobre-mi">
      <div className="section-heading">
        <span className="eyebrow">UN POCO SOBRE MÍ</span>
        <h2>
          Diseño con intención,
          <br />
          <span>creatividad y corazón.</span>
        </h2>
      </div>

      <p className="about-text">
        En Erika Studio transformamos ideas en experiencias digitales.
        Creamos páginas web y tiendas online con una imagen cuidada,
        navegación sencilla y diseños adaptables a celulares, tabletas y
        computadores.
      </p>
    </section>

    <section className="services section reveal" id="servicios">
      <div className="section-heading">
        <span className="eyebrow">LO QUE PUEDO HACER POR TI</span>
        <h2>
          Soluciones digitales
          <br />
          <span>para hacer crecer tu marca.</span>
        </h2>
      </div>

      <div className="services-grid">
        <article className="service-card reveal">
          <span className="service-icon">♡</span>
          <h3>Páginas web</h3>
          <p>
            Sitios modernos y profesionales para presentar tu empresa,
            tus servicios y tu marca.
          </p>
        </article>

        <article className="service-card reveal">
          <span className="service-icon">✧</span>
          <h3>Tiendas online</h3>
          <p>
            Espacios digitales para mostrar productos y ayudar a tus
            clientes a comprar de forma sencilla.
          </p>
        </article>

        <article className="service-card reveal">
          <span className="service-icon">♡</span>
          <h3>Diseño adaptable</h3>
          <p>
            Experiencias que se ven bien y funcionan en celulares,
            tabletas y computadores.
          </p>
        </article>
      </div>
    </section>

    <section className="portfolio section reveal" id="portafolio">
      <div className="section-heading">
        <span className="eyebrow">TRABAJOS DESTACADOS</span>
        <h2>
          Proyectos hechos
          <br />
          <span>con amor por los detalles.</span>
        </h2>
        <p>
          Descubre algunos de los diseños web que forman parte de mi
          portafolio.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.title}>
            <a
              className="project-image-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visitar el proyecto ${project.title}`}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`Vista previa de ${project.title}`}
                  loading="lazy"
                />
                <span className="project-image-label">
                  Ver página ↗
                </span>
              </div>
            </a>

            <div className="project-info">
              <span className="project-category">{project.category}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                className="project-visit"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                Visitar proyecto <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="contact section reveal" id="contacto">
      <span className="eyebrow">¿TRABAJAMOS JUNTOS?</span>

      <h2>
        Tu próxima página web
        <br />
        <span>puede comenzar aquí.</span>
      </h2>

      <p>
        Cuéntame tu idea y hagamos realidad un espacio digital que
        represente lo mejor de tu negocio.
      </p>

      <a
        className="button button-primary contact-button"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
      >
        <span className="whatsapp-small-icon" aria-hidden="true">
          ♡
        </span>
        Hablemos por WhatsApp
        <span aria-hidden="true">↗</span>
      </a>

      <span className="contact-note">
        Atención personalizada para tu próximo proyecto digital.
      </span>
    </section>
  </main>

  <footer className="footer">
    <a className="logo" href="#inicio">
      Erika<span>Studio</span>
      <span className="logo-heart">♡</span>
    </a>

    <p>Diseño web con creatividad y corazón. ♡</p>

    <a className="footer-contact" href={whatsappLink} target="_blank" rel="noreferrer">
      Hablemos de tu proyecto ↗
    </a>

    <span>© {new Date().getFullYear()} Erika Studio</span>
  </footer>

  <a
    className="whatsapp-float"
    href={whatsappLink}
    target="_blank"
    rel="noreferrer"
    aria-label="Contactar a Erika Studio por WhatsApp"
  >
    <svg
      className="whatsapp-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M16.04 3C8.87 3 3.04 8.78 3.04 15.9c0 2.27.6 4.49 1.75 6.44L3 29l6.88-1.8a13.1 13.1 0 0 0 6.16 1.55h.01c7.17 0 13-5.79 13-12.9A12.85 12.85 0 0 0 16.04 3Zm0 23.58c-1.9 0-3.77-.51-5.4-1.48l-.39-.23-4.08 1.07 1.09-3.96-.26-.41a10.58 10.58 0 0 1-1.63-5.67c0-5.88 4.82-10.66 10.68-10.66 2.84 0 5.52 1.11 7.53 3.13a10.55 10.55 0 0 1 3.13 7.52c0 5.88-4.81 10.67-10.67 10.67Zm5.86-7.99c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.73.16-.22.32-.84 1.04-1.03 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.84-1.59-1.87-1.78-2.19-.19-.32-.02-.49.14-.65.15-.14.32-.38.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.47 5.52 4.87.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z"
      />
    </svg>
    <span className="whatsapp-label">Hablemos por WhatsApp</span>
    <span className="whatsapp-pulse" aria-hidden="true" />
  </a>
</>

)
}

export default App