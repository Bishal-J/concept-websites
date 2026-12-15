const arrow = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
const instagram = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>`;
const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("App root not found");

app.innerHTML = `
<div class="topline"><span>GOOD HAIR DAYS START HERE</span><span>INDIRANAGAR · BENGALURU</span><a href="#booking">BOOK YOUR VISIT ${arrow}</a></div>
<header class="header"><a href="#" class="logo"><span class="logo-symbol">V.</span><span>VELOUR <small>HAIR STUDIO</small></span></a>
<nav class="nav" aria-label="Main navigation"><a href="#story">Our story</a><a href="#services">Services</a><a href="#artists">The artists</a><a href="#gallery">The looks</a></nav>
<a class="header-book" href="#booking">BOOK AN APPOINTMENT ${arrow}</a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button></header>
<div class="mobile-nav" aria-hidden="true"><a href="#story">Our story</a><a href="#services">Services</a><a href="#artists">The artists</a><a href="#gallery">The looks</a><a href="#booking">Book an appointment ${arrow}</a></div>
<main>
<section class="hero">
 <div class="hero-copy"><p class="eyebrow"><span></span> A LITTLE ROOM FOR YOURSELF</p><h1>Beauty is<br>better when<br>it feels <em>like you.</em></h1><p class="hero-desc">A thoughtful hair studio for the cuts, colour and little rituals that make you feel completely yourself.</p>
 <div class="hero-ctas"><a class="btn btn-dark" href="#booking">Find your appointment ${arrow}</a><a class="quiet-link" href="#services">Explore services</a></div>
 <div class="hero-foot"><span>01 — PERSONAL STYLE</span><span>02 — EXPERT HANDS</span><span>03 — GOOD ENERGY</span></div></div>
 <div class="hero-image"><img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&auto=format&fit=crop&q=85" alt="Beautiful modern hair salon interior"><div class="image-tag"><span>✳</span><small>YOUR TIME.<br>YOUR STYLE.</small></div><div class="image-caption">THE VELOUR EXPERIENCE <span>↗</span></div></div>
 <div class="hero-side-note">A MORE PERSONAL KIND OF SALON.</div>
</section>
<section class="intro" id="story"><div class="eyebrow dark-eyebrow"><span></span> THE VELOUR POINT OF VIEW</div><div class="intro-grid"><h2>Not a transformation.<br>A <em>recognition.</em></h2><div><p>We think the best hair doesn't feel like someone else's idea of beautiful. It feels like you, on your very best day.</p><p>So we listen first, take our time, and bring thoughtful technique to every appointment. No rush. No one-size-fits-all. Just good hair, made personal.</p><a class="line-link" href="#artists">Meet your new favourite people ${arrow}</a></div></div><div class="intro-stamp">EST.<br><strong>2016</strong><br>BENGALURU</div></section>
<section class="services" id="services"><div class="section-head"><div><p class="eyebrow"><span></span> WHAT WE DO</p><h2>The good stuff,<br><em>done beautifully.</em></h2></div><p>Whether you want a tiny refresh or a whole new chapter, let's find the right service for you.</p></div>
<div class="service-list">
 <a class="service-row" href="#booking"><span class="service-no">01</span><div><h3>Cut & styling</h3><p>Shape, movement and a finish that feels like you.</p></div><span class="service-price">FROM ₹1,200</span><span class="service-arrow">${arrow}</span></a>
 <a class="service-row" href="#booking"><span class="service-no">02</span><div><h3>Colour & balayage</h3><p>Dimensional colour, seamless blends and lived-in tones.</p></div><span class="service-price">FROM ₹3,500</span><span class="service-arrow">${arrow}</span></a>
 <a class="service-row" href="#booking"><span class="service-no">03</span><div><h3>Treatments & care</h3><p>A little reset for your hair and scalp.</p></div><span class="service-price">FROM ₹1,800</span><span class="service-arrow">${arrow}</span></a>
 <a class="service-row" href="#booking"><span class="service-no">04</span><div><h3>Occasion styling</h3><p>Effortless, polished looks for your big moments.</p></div><span class="service-price">FROM ₹2,000</span><span class="service-arrow">${arrow}</span></a>
</div><p class="service-note">A consultation helps us recommend the right service and final pricing for your hair.</p></section>
<section class="visual-break"><img src="https://images.unsplash.com/photo-1560869713-da86a9ecf4e4?w=1400&auto=format&fit=crop&q=85" alt="Hair stylist creating a beautiful hairstyle"><div class="visual-quote"><span>THE LITTLE DETAILS MAKE THE LOOK.</span><p>Good hair.<br><em>Good energy.</em><br>Good to go.</p></div></section>
<section class="artists" id="artists"><div class="section-head"><div><p class="eyebrow dark-eyebrow"><span></span> THE HANDS BEHIND THE HAIR</p><h2>Meet your <em>people.</em></h2></div><p>Good conversations. Great technique. People who care about the details as much as you do.</p></div><div class="artist-grid">
 <article><div class="artist-img"><img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=700&auto=format&fit=crop&q=80" alt="Portrait of a hair stylist"></div><div class="artist-meta"><div><h3>Rhea Kapoor</h3><span>CREATIVE DIRECTOR · CUTS</span></div><span>01 / 03</span></div></article>
 <article><div class="artist-img"><img src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=700&auto=format&fit=crop&q=80" alt="Portrait of a hair colour specialist"></div><div class="artist-meta"><div><h3>Arjun Mehta</h3><span>COLOUR SPECIALIST</span></div><span>02 / 03</span></div></article>
 <article><div class="artist-img"><img src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=700&auto=format&fit=crop&q=80" alt="Portrait of a salon stylist"></div><div class="artist-meta"><div><h3>Mira Shah</h3><span>STYLING & TREATMENTS</span></div><span>03 / 03</span></div></article>
</div></section>
<section class="gallery" id="gallery"><div class="gallery-head"><p class="eyebrow"><span></span> A LITTLE INSPIRATION</p><h2>Looks that feel <em>like you.</em></h2><a class="line-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer">FOLLOW OUR WORK ${instagram}</a></div><div class="gallery-grid"><img src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=700&auto=format&fit=crop&q=80" alt="Soft layered haircut inspiration"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700&auto=format&fit=crop&q=80" alt="Modern beauty and hair inspiration"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&auto=format&fit=crop&q=80" alt="Natural hair and beauty portrait"><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&auto=format&fit=crop&q=80" alt="Fresh hair styling inspiration"></div></section>
<section class="booking" id="booking"><div class="booking-orb"></div><div class="booking-inner"><p class="eyebrow"><span></span> YOUR CHAIR IS WAITING</p><h2>Come as you are.<br>Leave a little more <em>you.</em></h2><p>Tell us what you're thinking. We'll take it from there.</p><a class="btn btn-cream" href="mailto:hello@velourstudio.in?subject=Appointment%20enquiry">Let's book you in ${arrow}</a><div class="booking-details"><span>MON – SAT · 10 AM – 8 PM</span><span>INDIRANAGAR, BENGALURU</span></div></div></section>
</main>
<footer class="footer"><div class="footer-main"><a href="#" class="logo footer-logo"><span class="logo-symbol">V.</span><span>VELOUR <small>HAIR STUDIO</small></span></a><p>Good hair is a feeling.<br>Come find yours.</p><div class="footer-contact"><span>COME SAY HELLO</span><a href="mailto:hello@velourstudio.in">hello@velourstudio.in</a><a href="tel:+910000000000">+91 00000 00000</a></div><a class="insta" href="https://www.instagram.com/" target="_blank" rel="noreferrer">${instagram} INSTAGRAM</a></div><div class="footer-bottom"><span>© <span id="year"></span> VELOUR STUDIO · CONCEPT WEBSITE</span><span>MADE WITH INTENTION. ✳</span><a href="#">BACK TO TOP ↑</a></div></footer><div class="toast" role="status" aria-live="polite"></div>`;

const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const mobileNav = document.querySelector<HTMLDivElement>(".mobile-nav");
const closeMenu = () => {
  toggle?.setAttribute("aria-expanded", "false");
  mobileNav?.classList.remove("open");
  mobileNav?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
};
toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  mobileNav?.classList.toggle("open", !open);
  mobileNav?.setAttribute("aria-hidden", String(open));
  document.body.classList.toggle("menu-open", !open);
});
mobileNav
  ?.querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.querySelector("#year")!.textContent = String(new Date().getFullYear());
document
  .querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')
  .forEach((link) =>
    link.addEventListener("click", () => {
      const toast = document.querySelector<HTMLDivElement>(".toast");
      if (toast) {
        toast.textContent =
          "Your email app will open with an appointment enquiry.";
        toast.classList.add("show");
        window.setTimeout(() => toast.classList.remove("show"), 3000);
      }
    }),
  );
