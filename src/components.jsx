import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMenu, FiX, FiPlus, FiPlay, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { business, nav, photo, video } from './content';

export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Future Design Interior home">
      <img width="45" height="45" src="/favicon.svg" alt="" />
      <span><strong>FUTURE DESIGN</strong><small>INTERIOR</small></span>
    </a>
  );
}

export function Header({ chatUrl }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) { if (event.key === 'Escape') setOpen(false); }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Brand />
        <button type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="main-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {nav.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button nav-mobile-contact" href={chatUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> WhatsApp Enquiry</a>
        </nav>
        <a className="button header-contact" href={chatUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> WhatsApp Enquiry</a>
      </div>
    </header>
  );
}

export function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow">{label}</p><h2>{title}</h2></div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function ProjectCard({ project, onView }) {
  return (
    <article className="project-card">
      <button type="button" className="project-photo image-action" onClick={() => onView(project)} aria-label={'Open gallery for ' + project.title}>
        <img src={photo(project.image)} alt={project.alt} loading="lazy" />
        <span className="photo-icon"><FiPlus /></span>
      </button>
      <div className="project-meta">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.video && <button type="button" className="text-link" onClick={() => onView(project, true)}><FiPlay /> Watch kitchen walkthrough</button>}
      </div>
    </article>
  );
}

export function MediaDialog({ media, onClose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(media.startVideo);
  const items = media.gallery || [];
  const item = items[index];

  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, []);

  function move(direction) {
    setShowVideo(false);
    setIndex(current => (current + direction + items.length) % items.length);
  }

  function onKeyDown(event) {
    if (showVideo || items.length < 2) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  }

  return (
    <dialog ref={dialog} className="media-dialog" aria-labelledby="media-title" onClose={onClose} onKeyDown={onKeyDown}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="dialog-inner">
        <div className="dialog-header">
          <h2 id="media-title">{media.title}</h2>
          <button type="button" className="round-button" onClick={() => dialog.current.close()} autoFocus aria-label="Close preview"><FiX /></button>
        </div>
        <div className="dialog-media">
          {showVideo
            ? <video src={video(media.video)} poster={photo(media.image)} controls playsInline preload="metadata" aria-label={media.title} />
            : <div className="dialog-photo">
                <img src={photo(item[0])} alt={item[1]} />
              </div>}
        </div>
        <div className="dialog-controls">
          {items.length > 1 && !showVideo && <button type="button" className="round-button" aria-label="Previous photo" onClick={() => move(-1)}><FiChevronLeft /></button>}
          <p aria-live="polite">{showVideo ? media.videoDescription : item[1]}</p>
          {items.length > 1 && !showVideo && <button type="button" className="round-button" aria-label="Next photo" onClick={() => move(1)}><FiChevronRight /></button>}
        </div>
        {media.video && items.length > 0 && <button type="button" className="text-link dialog-switch" onClick={() => setShowVideo(!showVideo)}>{showVideo ? 'View project photos' : 'Watch project video'}</button>}
      </div>
    </dialog>
  );
}

export function ScrollVideo({ name, wideName, label }) {
  const ref = useRef(null);
  const pausedByVisitor = useRef(false);
  const resumeTime = useRef(0);
  const wideScreen = '(min-width: 701px)';
  const [wide, setWide] = useState(() => window.matchMedia(wideScreen).matches);

  useEffect(() => {
    const screen = window.matchMedia(wideScreen);

    function adjustVideo(event) {
      const player = ref.current;
      if (player.readyState > 0) resumeTime.current = player.currentTime;
      setWide(event.matches);
    }

    screen.addEventListener('change', adjustVideo);
    return () => screen.removeEventListener('change', adjustVideo);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const player = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pausedOnExit = false;

    function trackPause() {
      pausedByVisitor.current = !pausedOnExit && !player.ended;
      pausedOnExit = false;
    }

    function trackPlay() {
      pausedByVisitor.current = false;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !player.paused) {
        pausedOnExit = true;
        player.pause();
      } else if (entry.intersectionRatio >= 0.5 && player.paused && !player.ended && !pausedByVisitor.current && !motion.matches) {
        player.play().catch(() => {
          // The native controls are available when autoplay is blocked.
        });
      }
    }, { threshold: [0, 0.5] });

    player.addEventListener('pause', trackPause);
    player.addEventListener('play', trackPlay);
    observer.observe(player);
    return () => {
      observer.disconnect();
      player.removeEventListener('pause', trackPause);
      player.removeEventListener('play', trackPlay);
    };
  }, [wide]);

  function restorePosition(event) {
    const player = event.currentTarget;
    if (resumeTime.current > 0) {
      player.currentTime = Math.min(resumeTime.current, player.duration);
      resumeTime.current = 0;
    }
  }

  const asset = wide ? wideName : name;
  return (
    <video key={asset} ref={ref} src={video(asset)} poster={photo(asset)} width={wide ? 960 : 464} height={wide ? 600 : 832}
      controls muted playsInline preload="none" aria-label={label} onLoadedMetadata={restorePosition} />
  );
}

export function Comparison() {
  const [split, setSplit] = useState(52);
  return (
    <div className="comparison" style={{ '--split': split + '%' }}>
      <div className="comparison-photo before"><img src={photo('kitchen-before')} alt="Kitchen before cupboard fronts were installed" loading="lazy" /></div>
      <div className="comparison-photo after"><img src={photo('kitchen-sage')} alt="Kitchen after cupboard fronts were installed" loading="lazy" /></div>
      <span className="compare-label label-before" aria-hidden="true">Before</span>
      <span className="compare-label label-after" aria-hidden="true">After</span>
      <div className="compare-line" aria-hidden="true"><span><FiChevronLeft /><FiChevronRight /></span></div>
      <input type="range" min="0" max="100" value={split} onChange={event => setSplit(Number(event.target.value))}
        aria-label="Compare kitchen before and after installation" aria-valuetext={split + '% of the before image exposed'} />
    </div>
  );
}

export function Location({ className }) {
  return <p className={className}><FiMapPin aria-hidden="true" /> {business.address}</p>;
}
