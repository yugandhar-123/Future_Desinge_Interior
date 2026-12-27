import React, { useEffect, useState } from 'react';
import { FiArrowDown, FiCheck, FiMapPin, FiPhone, FiPlay } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Brand, Comparison, Header, Location, MediaDialog, ProjectCard, ScrollVideo, SectionHeading } from './components';
import { additionalEnquiryOptions, business, nav, photo, projects, serviceOptions, serviceOptionsTitle, services, steps, whatsapp } from './content';

const chatUrl = whatsapp("Hello Future Design Interior, I'd like to discuss a home interiors project.");
const strengths = [
  ['Customized interiors', 'Choose finishes, colours and storage that suit your home.'],
  ['Attention to detail', 'Consider how panel lines, handles and lighting come together.'],
  ['Modern design', 'Use clean-lined cupboards, fluted panels and marble-look surfaces.'],
  ['Practical storage', 'Make the most of wall space with fitted and overhead cupboards.'],
  ['Designed around you', 'Begin with the rooms you use and the changes you want to make.'],
];

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="eyebrow hero-kicker"><FiMapPin /> Pendurthi, Visakhapatnam</p>
        <h1 id="hero-heading">Transforming<br className="wide-break" /> houses into <em>beautiful homes.</em></h1>
        <p className="hero-copy">Thoughtfully designed interiors that bring beauty, comfort, and functionality into every space.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#contact">Enquire about your project</a>
          <a className="hero-secondary" href="#projects">Explore our projects <FiArrowDown aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="hero-figure">
        <img src={photo('living-tv-wall')} srcSet={photo('living-tv-wall-small') + ' 680w, ' + photo('living-tv-wall') + ' 1374w'} sizes="(max-width: 760px) 100vw, 57vw"
          alt="Future Design Interior living room with a marble-look TV wall, warm wood fluting and cream cupboards" fetchPriority="high" />
        <figcaption>Fluted TV wall <span>Living room</span></figcaption>
      </figure>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="shell section about" data-reveal>
      <div className="about-image"><img src={photo('vanity-small')} alt="Wood-look fluted panels and integrated shelving around a vanity" loading="lazy" /></div>
      <div className="about-copy">
        <p className="eyebrow">About us</p>
        <h2>Interiors for <em>the way you live.</em></h2>
        <p>Future Design Interior designs and fits home interiors in Visakhapatnam. From a single TV wall to coordinated storage and lighting across rooms, we plan the details around your space and how you use it.</p>
        <p>For a new home or a renovation, start with the rooms you want to change. We’ll discuss the layout, materials and finishes with you.</p>
        <a className="text-link" href="#services">Explore our services</a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section services-section" data-reveal>
      <div className="shell">
        <SectionHeading label="Our services" title="Design for every room" description="Explore the finishes, fitted storage and lighting in our project photos." />
        <div className="service-options">
          <h3>{serviceOptionsTitle}</h3>
          <ul aria-label={serviceOptionsTitle}>
            {serviceOptions.map(option => <li key={option}>{option}</li>)}
          </ul>
        </div>
        <div className="service-grid">
          {services.map(service => (
            <article className="service-card" key={service.title}>
              <div className="service-image"><img src={photo(service.image + '-small')} alt="" style={{ objectPosition: service.position }} loading="lazy" /></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ onView }) {
  return (
    <section id="projects" className="section shell" data-reveal>
      <SectionHeading label="Our projects" title="Inside our work" description="Open a project to see the finishes, lighting and fitted storage up close." />
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.title} project={project} onView={onView} />)}
      </div>
    </section>
  );
}

function Transformation() {
  return (
    <section className="transformation" data-reveal aria-labelledby="transformation-heading">
      <div className="shell transform-inner">
        <div>
          <p className="eyebrow">Kitchen transformation</p>
          <h2 id="transformation-heading">From open shelves to <em>fitted storage.</em></h2>
          <p>See how cupboard fronts and overhead cabinets changed the kitchen while following the existing L-shaped counter.</p>
          <p className="compare-instruction">Drag the slider to compare the two stages.</p>
        </div>
        <Comparison />
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="section shell strengths" data-reveal aria-labelledby="strengths-heading">
      <div><p className="eyebrow">Why choose us</p><h2 id="strengths-heading">What we consider <em>in every room.</em></h2></div>
      <ul>
        {strengths.map(([title, description]) => <li key={title}><FiCheck aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>)}
      </ul>
    </section>
  );
}

function Process({ onView }) {
  function openInstallation() {
    onView({ title: 'On-site cabinet installation', video: 'installation', image: 'installation', videoDescription: 'A look at overhead cabinetry being fitted on site.' }, true);
  }

  return (
    <section className="section process-section" data-reveal>
      <div className="shell">
        <SectionHeading label="Our process" title="From enquiry to installation" />
        <div className="process-grid">
          <ol>
            {steps.map(([title, description]) => <li key={title}><div><h3>{title}</h3><p>{description}</p></div></li>)}
          </ol>
          <button type="button" className="installation-card image-action" onClick={openInstallation} aria-label="Watch on-site cabinet installation">
            <img src={photo('installation')} alt="Installers fitting overhead cupboards on site" loading="lazy" />
            <span><FiPlay /> Watch the installation</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function FinishedHome() {
  return (
    <section className="finished-home" aria-labelledby="finished-home-heading">
      <div className="shell finished-home-inner" data-reveal>
        <div className="finished-home-copy">
          <p className="eyebrow">Project walkthrough</p>
          <h2 id="finished-home-heading">See the <em>finished home.</em></h2>
          <p>See the fluted TV wall, fitted kitchen, bedroom wardrobes and vanity, with the feature lighting switched on.</p>
        </div>
        <ScrollVideo name="finished-home" wideName="finished-home-landscape" label="Finished home walkthrough" />
      </div>
    </section>
  );
}

function Contact() {
  function sendEnquiry(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = [
      'Hello Future Design Interior, I would like to discuss an interiors project.',
      '', 'Name: ' + fields.get('name').trim(), 'Phone: ' + fields.get('phone').trim(),
      'House location: ' + fields.get('location').trim(), 'Interior work: ' + fields.get('work'),
      'Project description: ' + fields.get('description').trim(),
    ].join('\n');
    window.open(whatsapp(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="shell contact-grid" data-reveal>
        <div className="contact-info">
          <p className="eyebrow">Project enquiries</p>
          <h2>Tell us about <em>your home.</em></h2>
          <p>Share the rooms you’re planning, where your home is, and what you’d like to change.</p>
          <Location className="contact-location" />
          <div className="contact-phones">
            {business.contacts.map(person => <a key={person.name} href={'tel:+91' + person.number}><FiPhone aria-hidden="true" /><span><strong>{person.name}</strong><br />+91 {person.number}</span></a>)}
          </div>
        </div>
        <form className="enquiry-form" onSubmit={sendEnquiry}>
          <div className="form-row">
            <label>Your name<input name="name" autoComplete="name" required pattern={'.*\u005cS.*'} maxLength={80} placeholder="Full name" /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern={'[+]?(?:[0-9] ?){10,15}'} placeholder="Mobile number" /></label>
          </div>
          <div className="form-row">
            <label>House location<input name="location" required pattern={'.*\u005cS.*'} maxLength={120} placeholder="Area or neighbourhood" /></label>
            <label>Type of interior work<select name="work" defaultValue="" required>
              <option value="" disabled>Select a service</option>
              {services.map(service => <option key={service.title}>{service.title}</option>)}
              <optgroup label={serviceOptionsTitle}>
                {additionalEnquiryOptions.map(option => <option key={option}>{option}</option>)}
              </optgroup>
              <option>Multiple rooms or other interior work</option>
            </select></label>
          </div>
          <label>Project description<textarea name="description" maxLength={800} rows={4} placeholder="Which rooms or finishes are you considering?" required /></label>
          <div className="form-footer">
            <button type="submit" className="button button-dark"><FaWhatsapp /> Continue to WhatsApp</button>
            <p className="form-note">Review your enquiry in WhatsApp before sending it.</p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div><Brand /><p>Customized home interiors, fitted storage and decorative finishes in Visakhapatnam.</p></div>
          <nav aria-label="Footer navigation"><h2>Explore</h2>{nav.map(([label, id]) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
          <div><h2>Get in touch</h2><p>{business.address}</p>
            {business.contacts.map(person => <a key={person.name} href={'tel:+91' + person.number}>{person.name} · +91 {person.number}</a>)}
            <a href={'mailto:' + business.email}>{business.email}</a>
            <a href={chatUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> WhatsApp</a>
            {business.instagram ? <a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> : <span className="social-placeholder">Instagram handle coming soon</span>}
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Future Design Interior.</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [media, setMedia] = useState(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('[data-reveal]').forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function openMedia(project, startVideo = false) {
    setMedia({ ...project, startVideo, videoDescription: project.videoDescription || 'A walkthrough of the finished kitchen cabinetry.' });
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header chatUrl={chatUrl} />
      <main id="main-content">
        <Hero />
        <Projects onView={openMedia} />
        <Transformation />
        <About />
        <Services />
        <Strengths />
        <Process onView={openMedia} />
        <FinishedHome />
        <Contact />
      </main>
      <Footer />
      <a className="floating-chat" href={chatUrl} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp"><FaWhatsapp /></a>
      {media && <MediaDialog media={media} onClose={() => setMedia(null)} />}
    </>
  );
}
