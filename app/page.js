"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// ======== HERO SOCIAL MEDIA LINKS ========
const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1Jn7pC6FDD/",
    path: "M13.5 8.5V6.8c0-.8.5-1 1-1h2.5V2h-3.3C10.8 2 10 4 10 6.4v2.1H7v3.9h3V22h4.2v-9.6h3.1l.5-3.9h-3.6Z",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/awais_ijaz99?exln=cTZzdzVhdWNwaWRr",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/awais-ijaz-52217b38b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    path: "M5.2 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.7v1.6h.1a4.1 4.1 0 0 1 3.7-2c4 0 4.7 2.6 4.7 6V21h-3.8v-5.7c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.5V9Z",
  },
];

// ======== PORTFOLIO STATISTICS DATA ========
const stats = [
  {
    value: "1.5+",
    target: 1.5,
    decimal: true,
    label: "Years of experience",
  },
  {
    value: "20+",
    target: 20,
    label: "Projects completed",
  },
  {
    value: "6+",
    target: 6,
    label: "Technologies mastered",
  },
  {
    value: "15+",
    target: 15,
    label: "Satisfied Clients",
  },
];

// ======== ANIMATED STATISTICS COUNTER ========
function Counter({ target, decimal = false }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationId;
    const duration = 2000;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const current = target * progress;

      setCount(
        decimal
          ? Number(current.toFixed(1))
          : Math.floor(current)
      );

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [target, decimal]);

  return <>{decimal ? count.toFixed(1) : count}+</>;
}

// ======== REUSABLE STATS GRID COMPONENT ========
function Stats() {
  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <h3>
            <Counter
              target={stat.target}
              decimal={stat.decimal}
            />
          </h3>

          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

// ======== WHY HIRE ME FEATURES DATA ========
const whyFeatures = [
  {
    title: "Pixel-perfect, responsive UI",
    text: "Interfaces that match the design and look sharp on every screen, from small phones to large desktops.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    title: "Performance first",
    text: "Lightweight code and optimised Next.js builds, so your website loads fast and feels instant.",
    icon: (
      <>
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </>
    ),
  },
  {
    title: "Modern tech stack",
    text: "React.js, Next.js and Tailwind CSS, with clean, reusable and easy-to-maintain components.",
    icon: (
      <>
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
      </>
    ),
  },
  {
    title: "Smooth interactions",
    text: "Thoughtful hover states and transitions that make the product feel polished and alive.",
    icon: (
      <>
        <path d="M5 3l14 7-6 2-2 6L5 3z" />
      </>
    ),
  },
  {
    title: "Clear communication",
    text: "Regular updates, honest timelines and quick replies, so you always know where the project stands.",
    icon: (
      <>
        <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z" />
      </>
    ),
  },
  {
    title: "Reliable delivery",
    text: "I take ownership of the work and pay attention to the details, so it is delivered on time.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
      </>
    ),
  },
];

// ======== TECHNOLOGIES USED IN THE SHOWCASE ========
const techStack = ["React.js", "Next.js", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"];

// ======== WHY HIRE ME SECTION ========
function WhyHireMe() {
  return (
    <section className="why-section" id="why-hire-me">
      <div className="why-inner">
        <div className="why-header">
          <span className="why-eyebrow">Why Hire Me</span>
          <h2 className="why-title">
            Let&apos;s build something that <span>stands out</span>
          </h2>
          <p className="why-subtitle">
            I combine clean design sense with solid engineering, so your website
            looks great, runs fast and is easy to grow.
          </p>
        </div>

        <div className="why-grid">
          {whyFeatures.map(({ title, text, icon }, index) => (
            <article className="why-card" key={title}>
              <span className="why-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="why-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icon}
                </svg>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="why-stack">
          <p className="why-stack-label">Tech I work with</p>
          <ul className="why-chips">
            {techStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>

        <div className="why-cta">
          <div>
            <h3>Have a project in mind?</h3>
            <p>
              Let&apos;s turn your idea into a fast, polished and fully responsive
              website. I&apos;d love to hear about it.
            </p>
          </div>
          <div className="why-cta-actions">
            <a href="/contact" className="why-btn why-btn-primary">
              Hire Me
            </a>
            <a href="/Awais-ijaz-ca.pdf" download="Awais-ijaz-ca.pdf" className="why-btn why-btn-outline">
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* ======== WHY HIRE ME SECTION STYLES ======== */}
    </section>
  );
}


// ======== TECHNOLOGY AND SERVICES SHOWCASE SECTION ========
function TechShowcase() {
  const services = [
    {
      title: "UI/UX Design",
      description: "Modern, responsive layouts designed for a smooth experience on every device.",
      icon: "design",
    },
    {
      title: "React Development",
      description: "Interactive components, reusable UI, and efficient state management.",
      icon: "react",
    },
    {
      title: "Next.js Apps",
      description: "Fast, performance-focused web applications with modern routing.",
      icon: "next",
    },
    {
      title: "Tailwind Styling",
      description: "Clean, pixel-perfect interfaces with consistent responsive styling.",
      icon: "tailwind",
    },
  ];

  return (
    <section className="tech-showcase" id="services">
      <div className="tech-showcase-inner">
        <div className="tech-profile-wrap">
          <div className="tech-profile-card">
            <div className="tech-monogram-wrap"><div className="tech-monogram">AWAIS</div></div>
            <p className="tech-profile-name">Awais Ijaz</p>
            <p className="tech-profile-role">Frontend Developer</p>
            <span className="tech-profile-divider" />
            <div className="tech-badges">
              <span><b className="react-mark">⚛</b> React</span>
              <span><b className="next-mark">N</b> Next.js</span>
              <span><b className="tailwind-mark">≋</b> Tailwind</span>
            </div>
          </div>
          <span className="tech-profile-glow" aria-hidden="true" />
        </div>

        <div className="tech-content">
          <span className="tech-eyebrow">What I do</span>
          <h2 className="tech-heading">
            Frontend Developer
            <span>Extraordinaire</span>
          </h2>
          <p className="tech-intro">
            Passionate about crafting modern, responsive web experiences using
            React.js, Next.js, and Tailwind CSS. I build clean, pixel-perfect
            interfaces that feel intuitive on every screen.
          </p>

          <div className="tech-service-grid">
            {services.map((service) => (
              <article className="tech-service-card" key={service.title}>
                <div className={`tech-service-icon ${service.icon}`} aria-hidden="true">
                  {service.icon === "design" && (
                    <svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.6 1.6 0 0 1 1.1-2.7H18a3 3 0 0 0 3-3c0-5-4-8.9-9-8.9Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="10" cy="6.8" r="1"/><circle cx="14.5" cy="7.2" r="1"/></svg>
                  )}
                  {service.icon === "react" && (
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></svg>
                  )}
                  {service.icon === "next" && <span className="next-logo">N</span>}
                  {service.icon === "tailwind" && <span className="tailwind-logo">≋</span>}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ======== TECHNOLOGY SHOWCASE SECTION STYLES ======== */}
    </section>
  );
}

// ======== WEBSITE FOOTER AND CONTACT LINKS SECTION ========
function Footer() {
  const year = new Date().getFullYear();

  // ======== FOOTER CONTENT: EMAIL, PHONE, SOCIAL LINKS, COPYRIGHT ========
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <h2 className="footer-title">Let&apos;s Connect</h2>
        <p className="footer-description">
          Have a project or idea in mind? Feel free to reach out. I love
          collaborating and bringing innovative ideas to life!
        </p>

        <div className="footer-contact-links">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=awaisijazawaisijaz100@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-btn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
            <span>Email Me</span>
          </a>

          <a href="tel:+923117664343" className="footer-contact-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
            </svg>
            <span>Call Me</span>
          </a>

          <a
            href="https://www.linkedin.com/in/awais-ijaz-52217b38b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-btn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>      
        </div>

        <p className="footer-copyright">
          © {year} Awais Ijaz. All rights reserved.
        </p>
      </div>

      {/* ======== FOOTER SECTION STYLES ======== */}
    </footer>
  );
}

// ======== MAIN PORTFOLIO HOME / HERO COMPONENT ========
export default function PortfolioHero() {
  return (
    <>
    <main className="hero-wrapper">
      <div className="hero-card">

        {/* ======== HERO MAIN ======== */}
        <section className="hero-main">

          {/* Left: portrait, cyan blob, white curve & glow (traced from the reference image) */}
          <div className="hero-portrait-column">
            <div className="blob-stage">
              {/* Shared clip shape: everything above the shoulders is free,
                  the bottom is cut along one big circle (as in the reference) */}
              <svg className="blob-defs" width="0" height="0" aria-hidden="true" focusable="false">
                <defs>
                  <clipPath id="portrait-clip" clipPathUnits="objectBoundingBox">
                    <rect x="0" y="0" width="1" height="0.7595" />
                    <ellipse cx="0.5269" cy="0.5418" rx="0.3017" ry="0.3605" />
                  </clipPath>
                </defs>
              </svg>

              {/* Cyan glow + cyan blob */}
              <svg className="blob-art blob-art-back" viewBox="0 0 944 790" aria-hidden="true" focusable="false">
                <defs>
                  <clipPath id="blob-clip">
                    <rect x="0" y="0" width="944" height="600" />
                    <circle cx="497.5" cy="428" r="284.8" />
                  </clipPath>
                  <filter id="blob-blur-near" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="35" />
                  </filter>
                  <filter id="blob-blur-far" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="90" />
                  </filter>
                </defs>
                <g filter="url(#blob-blur-far)" opacity="0.9">
                  <g clipPath="url(#blob-clip)">
                    <path d="M 392 126 C 326 127, 260 163, 226 240 C 203 292, 189 345, 188 392 C 187 420, 192 445, 198 470 C 206 495, 216 515, 230 540 C 238 556, 246 568, 256 582 C 300 640, 340 690, 420 740 C 520 790, 640 745, 668 672 C 678 655, 690 635, 696 612 C 706 590, 712 575, 711 560 C 708 525, 700 505, 685 480 C 668 450, 650 430, 628 395 C 610 365, 598 340, 585 310 C 565 240, 540 190, 500 160 C 460 135, 425 126, 392 126 Z" fill="#0cbcff" />
                  </g>
                  <path d="M 262.5 428 A 235 235 0 0 0 732.5 428 Z" fill="#0cbcff" />
                </g>
                <g filter="url(#blob-blur-near)" opacity="0.7">
                  <g clipPath="url(#blob-clip)">
                    <path d="M 392 126 C 326 127, 260 163, 226 240 C 203 292, 189 345, 188 392 C 187 420, 192 445, 198 470 C 206 495, 216 515, 230 540 C 238 556, 246 568, 256 582 C 300 640, 340 690, 420 740 C 520 790, 640 745, 668 672 C 678 655, 690 635, 696 612 C 706 590, 712 575, 711 560 C 708 525, 700 505, 685 480 C 668 450, 650 430, 628 395 C 610 365, 598 340, 585 310 C 565 240, 540 190, 500 160 C 460 135, 425 126, 392 126 Z" fill="#0cbcff" />
                  </g>
                  <path d="M 262.5 428 A 235 235 0 0 0 732.5 428 Z" fill="#0cbcff" />
                </g>
                <g clipPath="url(#blob-clip)">
                  <path d="M 392 126 C 326 127, 260 163, 226 240 C 203 292, 189 345, 188 392 C 187 420, 192 445, 198 470 C 206 495, 216 515, 230 540 C 238 556, 246 568, 256 582 C 300 640, 340 690, 420 740 C 520 790, 640 745, 668 672 C 678 655, 690 635, 696 612 C 706 590, 712 575, 711 560 C 708 525, 700 505, 685 480 C 668 450, 650 430, 628 395 C 610 365, 598 340, 585 310 C 565 240, 540 190, 500 160 C 460 135, 425 126, 392 126 Z" fill="#0cbcff" />
                </g>
              </svg>

              {/* Thin white curved outline (sits behind the portrait) */}
              <svg className="blob-art blob-art-outline" viewBox="0 0 944 790" aria-hidden="true" focusable="false">
                <g fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M 400 126 C 330 140, 275 190, 248 260 C 232 310, 226 365, 230 420 C 233 465, 245 500, 262 530 C 266 540, 270 548, 274 556" vectorEffect="non-scaling-stroke" />
                  <path d="M 578 300 C 600 335, 628 372, 655 420 C 690 470, 740 505, 755 550 C 765 590, 740 630, 705 662 C 660 700, 590 716, 486 720" vectorEffect="non-scaling-stroke" />
                </g>
              </svg>

              {/* Portrait */}
              <div className="blob-portrait-clip">
                <div className="blob-portrait-mask">
                  <Image
                    src="/awais-portrait-v2.png"
                    alt="Awais Ijaz"
                    width={352}
                    height={640}
                    priority
                    className="hero-portrait-img"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Typography & Buttons */}
          <div className="hero-copy">
            <p className="hero-eyebrow">Hello, I&apos;m</p>
            <h1 className="hero-title">Awais Ijaz</h1>
            <p className="hero-role">
              And I&apos;m a <span>Frontend Developer</span>
              {/* <span className="typing-cursor">|</span> */}
            </p>

            <p className="hero-description">
              I craft modern, responsive, and high-performance web experiences using React.js, Next.js, and Tailwind CSS. Passionate about clean UI, smooth interactions, and turning ideas into impactful digital experiences.
            </p>

            <ul className="hero-socials">
              {socialLinks.map(({ name, url, path }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label={name}
                    title={name}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-[36px] items-center justify-center rounded-[3px] border border-[#13bdf2] bg-[#13bdf2] px-[21px] text-[12px] font-semibold text-[#06131d] no-underline transition-all duration-300 hover:shadow-[0_0_12px_rgba(19,189,242,0.4)]"
              >
                Hire Me
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-[36px] items-center justify-center rounded-[3px] border border-[#13bdf2] bg-transparent px-[21px] text-[12px] font-semibold text-[#13bdf2] no-underline transition-all duration-300 hover:bg-[#13bdf2] hover:text-[#06131d] hover:shadow-[0_0_12px_rgba(19,189,242,0.4)]"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </section>

        {/* ======== BOTTOM STATS ======== */}
        <footer className="hero-stats">
          {stats.map(({ target, decimal, label }) => (
            <div className="hero-stat" key={label}>
              <strong>
                <Counter target={target} decimal={decimal} />
              </strong>
              <span>{label}</span>
            </div>
          ))}
        </footer>

      </div>

      {/* ======== HERO, NAVBAR, STATS AND RESPONSIVE STYLES ======== */}
    </main>

    <TechShowcase />
    <WhyHireMe />
    <Footer />
    </>
  );
}

