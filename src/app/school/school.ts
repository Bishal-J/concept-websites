const icon = (name: string, size = 20) => {
  const paths: Record<string, string> = {
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    play: '<path d="m9 6 10 6-10 6z" fill="currentColor" stroke="none"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone:
      '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.9L7.7 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.9-.6l2.8.5a2 2 0 0 1 1.7 2.6Z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h7"/>',
    bulb: '<path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.8h6c0-.8.4-1.4 1-1.8A7 7 0 0 0 11 2z"/>',
    globe:
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    heart:
      '<path d="M20.8 8.6c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 2.6Z"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] ?? paths.arrow}</svg>`;
};

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("App root not found");

app.innerHTML = `
  <div class="announcement"><span class="announcement-dot"></span> Admissions open for the 2026–27 academic year <a href="#admissions">Explore admissions ${icon("arrow", 14)}</a></div>
  <header class="site-header">
    <a class="brand" href="#" aria-label="Northstar Academy home">
      <span class="brand-mark"><span></span><span></span><span></span><span></span></span>
      <span class="brand-name">northstar<span>academy</span></span>
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="#about">Our story</a><a href="#learning">Learning</a><a href="#campus">Campus life</a><a href="#community">Community</a>
    </nav>
    <a class="button button-dark header-cta" href="#admissions">Enquire now ${icon("arrow", 16)}</a>
    <button class="mobile-toggle" aria-label="Open menu" aria-expanded="false">${icon("menu", 23)}</button>
  </header>
  <div class="mobile-menu" aria-hidden="true">
    <a href="#about">Our story</a><a href="#learning">Learning</a><a href="#campus">Campus life</a><a href="#community">Community</a><a class="button button-dark" href="#admissions">Enquire now ${icon("arrow", 16)}</a>
  </div>

  <main>
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> A place to become</div>
        <h1>Big dreams.<br><em>Bright</em> beginnings.</h1>
        <p class="hero-intro">An inspiring learning community where curious minds find their spark, discover their strengths, and shape a future full of possibility.</p>
        <div class="hero-actions"><a class="button button-primary" href="#admissions">Discover Northstar ${icon("arrow", 17)}</a><a class="text-link" href="#about"><span class="play-icon">${icon("play", 12)}</span> Get to know us</a></div>
        <div class="hero-proof"><div class="avatar-stack"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces" alt=""><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces" alt=""><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces" alt=""></div><div><div class="proof-stars">${icon("star", 13)} ${icon("star", 13)} ${icon("star", 13)} ${icon("star", 13)} ${icon("star", 13)}</div><p><strong>A community that cares</strong><br><span>Growing together, every day.</span></p></div></div>
      </div>
      <div class="hero-visual">
        <div class="hero-photo-wrap"><img class="hero-photo" src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=85" alt="Students learning together in a bright classroom"><div class="photo-sticker"><span>✳</span><small>Learn with<br>purpose.</small></div></div>
        <div class="hero-note"><span class="note-icon">${icon("bulb", 19)}</span><div><strong>Wonder leads the way.</strong><span>Learning that lasts a lifetime.</span></div></div>
        <div class="hero-index">01 <span></span> 04</div>
      </div>
      <div class="hero-bottom"><span>EST. 2008 · LEARN / LEAD / SHINE</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section class="ticker" aria-label="Our values"><div class="ticker-track"><span>Curiosity first</span><b>✳</b><span>Confidence always</span><b>✳</b><span>Kindness matters</span><b>✳</b><span>Possibility is endless</span><b>✳</b><span>Curiosity first</span><b>✳</b><span>Confidence always</span><b>✳</b></div></section>

    <section class="intro-section section-pad" id="about">
      <div class="section-kicker">01 / THE NORTHSTAR WAY</div>
      <div class="intro-grid">
        <h2>Education should open <em>doors,</em> not just fill notebooks.</h2>
        <div class="intro-text"><p>We believe every child arrives with a universe of potential. Our role is to create the space, support, and experiences that help it unfold.</p><a class="underlined-link" href="#learning">What makes us different ${icon("arrow", 16)}</a></div>
      </div>
      <div class="stats-grid"><div class="stat"><strong>15<span>+</span></strong><p>Years of nurturing<br>young minds</p></div><div class="stat"><strong>1,200<span>+</span></strong><p>Happy, curious<br>learners</p></div><div class="stat"><strong>45<span>+</span></strong><p>Dedicated educators<br>and mentors</p></div><div class="stat"><strong>12<span>:1</span></strong><p>Student-first<br>learning ratio</p></div></div>
    </section>

    <section class="learning-section section-pad" id="learning">
      <div class="section-top"><div><div class="section-kicker">02 / LEARNING THAT LIVES</div><h2>Room to grow.<br><em>Space to shine.</em></h2></div><p>Strong foundations, fresh perspectives, and the freedom to explore what makes each learner unique.</p></div>
      <div class="program-grid">
        <article class="program-card program-one"><div class="program-image"><img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&auto=format&fit=crop&q=80" alt="Young children learning through play"><span class="program-number">01</span></div><div class="program-info"><div><span class="program-age">AGES 3–6</span><h3>Early years</h3><p>Wonder-filled beginnings built on play, discovery, and belonging.</p></div><a href="#admissions" aria-label="Explore early years">${icon("arrow", 20)}</a></div></article>
        <article class="program-card program-two"><div class="program-image"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=80" alt="Primary school students in class"><span class="program-number">02</span></div><div class="program-info"><div><span class="program-age">AGES 6–11</span><h3>Primary school</h3><p>Building confidence, strong foundations, and a love of learning.</p></div><a href="#admissions" aria-label="Explore primary school">${icon("arrow", 20)}</a></div></article>
        <article class="program-card program-three"><div class="program-image"><img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=900&auto=format&fit=crop&q=80" alt="Students collaborating in a classroom"><span class="program-number">03</span></div><div class="program-info"><div><span class="program-age">AGES 11–16</span><h3>Middle & senior</h3><p>Finding their voice, thinking critically, and preparing for what’s next.</p></div><a href="#admissions" aria-label="Explore middle and senior school">${icon("arrow", 20)}</a></div></article>
      </div>
    </section>

    <section class="manifesto" id="campus">
      <div class="manifesto-image"><img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&auto=format&fit=crop&q=85" alt="Bright and welcoming school campus"></div>
      <div class="manifesto-copy"><div class="section-kicker">03 / MORE THAN A CLASSROOM</div><h2>A little more<br> wonder in <em>every day.</em></h2><p>From the first hello in the morning to the proud moment of figuring something out, the best learning happens when children feel safe, seen, and inspired.</p><div class="feature-list"><div>${icon("bulb", 20)}<span><strong>Curiosity-led learning</strong><small>Questions are always welcome here.</small></span></div><div>${icon("heart", 20)}<span><strong>Care at every step</strong><small>Every child is known and supported.</small></span></div><div>${icon("globe", 20)}<span><strong>A world of possibilities</strong><small>Skills and values for a changing world.</small></span></div></div><a class="button button-primary" href="#admissions">Explore our campus ${icon("arrow", 16)}</a></div>
    </section>

    <section class="community-section section-pad" id="community">
      <div class="community-heading"><div><div class="section-kicker">04 / THE PEOPLE WHO MAKE US</div><h2>It takes a <em>community.</em></h2></div><p>Great schools are built on great relationships. We bring families, educators, and learners together.</p></div>
      <div class="community-grid"><div class="community-main"><img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1100&auto=format&fit=crop&q=85" alt="Students sharing a joyful moment outdoors"><div class="community-caption"><span>01 — BELONGING</span><strong>A place where every voice matters.</strong></div></div><div class="community-side"><div class="quote-mark">“</div><blockquote>Northstar feels like a second home. Our child comes back every day with a new story, a new question, and a bigger smile.</blockquote><div class="quote-person"><div class="quote-avatar">SM</div><div><strong>Sarah M.</strong><span>Parent community member</span></div></div><div class="quote-dots"><span></span><span></span><span></span></div></div></div>
    </section>

    <section class="admissions-section" id="admissions"><div class="admissions-orbit orbit-one"></div><div class="admissions-orbit orbit-two"></div><div class="admissions-content"><div class="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>Let's make room<br>for <em>what's possible.</em></h2><p>Come see what makes Northstar a special place to learn and grow. We’d love to show you around.</p><a class="button button-light" href="mailto:hello@northstaracademy.edu">Start a conversation ${icon("arrow", 17)}</a><span class="admissions-footnote">ADMISSIONS OPEN · 2026–27</span></div><div class="admissions-sun">✳</div></section>
  </main>

  <footer class="site-footer"><div class="footer-top"><a class="brand brand-footer" href="#"><span class="brand-mark"><span></span><span></span><span></span><span></span></span><span class="brand-name">northstar<span>academy</span></span></a><p>Curious minds. Kind hearts.<br>Bright futures.</p><a class="back-top" href="#">BACK TO TOP ↑</a></div><div class="footer-bottom"><span>© <span id="year"></span> NORTHSTAR ACADEMY. CONCEPT WEBSITE.</span><div><a href="mailto:hello@northstaracademy.edu">hello@northstaracademy.edu</a><a href="tel:+910000000000">+91 00000 00000</a></div><span>MADE FOR BIGGER POSSIBILITIES ✳</span></div></footer>
  <div class="toast" role="status" aria-live="polite"></div>
`;

const toggle = document.querySelector<HTMLButtonElement>(".mobile-toggle");
const menu = document.querySelector<HTMLDivElement>(".mobile-menu");
toggle?.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  toggle.innerHTML = icon(isOpen ? "menu" : "close", 23);
  menu?.classList.toggle("is-open", !isOpen);
  menu?.setAttribute("aria-hidden", String(isOpen));
  document.body.classList.toggle("menu-open", !isOpen);
});
menu?.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    toggle?.setAttribute("aria-expanded", "false");
    if (toggle) toggle.innerHTML = icon("menu", 23);
    document.body.classList.remove("menu-open");
  }),
);
document.querySelector("#year")!.textContent = String(new Date().getFullYear());

// Keep the demo enquiry action helpful without pretending a backend is connected.
document
  .querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')
  .forEach((link) => {
    link.addEventListener("click", () => {
      const toast = document.querySelector<HTMLDivElement>(".toast");
      if (toast) {
        toast.textContent =
          "Email app will open so you can contact Northstar Academy.";
        toast.classList.add("show");
        window.setTimeout(() => toast.classList.remove("show"), 3200);
      }
    });
  });
