const arrow = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("App root not found");
app.innerHTML = `
<div class="topbar"><span>REAL ESTATE, RECONSIDERED.</span><span>BENGALURU · INDIA</span><a href="#contact">SPEAK TO AN ADVISOR ${arrow}</a></div>
<header class="header"><a class="brand" href="#"><span class="brand-symbol">F<span>.</span></span><span class="brand-name">FORMA<small>ESTATES & PROPERTY</small></span></a><nav class="nav"><a href="#properties">Properties</a><a href="#approach">Our approach</a><a href="#neighbourhoods">Neighbourhoods</a><a href="#journal">Journal</a></nav><a class="header-cta" href="#contact">LET'S FIND YOUR PLACE ${arrow}</a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button></header>
<div class="mobile-nav" aria-hidden="true"><a href="#properties">Properties</a><a href="#approach">Our approach</a><a href="#neighbourhoods">Neighbourhoods</a><a href="#journal">Journal</a><a href="#contact">Speak to an advisor ${arrow}</a></div>
<main>
<section class="hero"><div class="hero-copy"><p class="eyebrow"><i></i> A MORE CONSIDERED WAY HOME</p><h1>Find a place<br>that feels like<br><em>your next.</em></h1><p class="hero-desc">Exceptional spaces. Thoughtful guidance. A property journey shaped around the way you want to live.</p><div class="hero-actions"><a class="btn btn-dark" href="#properties">Explore properties ${arrow}</a><a class="simple-link" href="#approach">Why FORMA?</a></div><div class="hero-micro"><span>01 — PERSONAL GUIDANCE</span><span>02 — THOUGHTFUL PICKS</span></div></div><div class="hero-visual"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1300&auto=format&fit=crop&q=85" alt="Contemporary luxury home with warm natural materials"><div class="hero-label"><span>FEATURED RESIDENCE</span><strong>01 / 04</strong></div><div class="hero-card"><small>THE ART OF LIVING WELL</small><strong>Space to<br>be yourself.</strong><span>DESIGNED AROUND YOU ↗</span></div></div><div class="hero-bottom"><span>CURATED HOMES · BETTER DECISIONS</span><span>SCROLL TO DISCOVER ↓</span></div></section>
<section class="trust"><div><strong>12<span>+</span></strong><small>YEARS OF LOCAL<br>MARKET KNOWLEDGE</small></div><div><strong>350<span>+</span></strong><small>HOMES HELPED<br>FIND THEIR PEOPLE</small></div><div><strong>18</strong><small>NEIGHBOURHOODS<br>WE KNOW BY HEART</small></div><div class="trust-note">GOOD PROPERTY ADVICE<br>STARTS WITH LISTENING.</div></section>
<section class="properties section" id="properties"><div class="section-heading"><div><p class="eyebrow"><i></i> A FEW PLACES TO BEGIN</p><h2>Spaces with<br><em>something special.</em></h2></div><p>Every home has a story. These are a few of the spaces we think are worth a closer look.</p></div><div class="property-grid">
<article class="property-card"><div class="property-image"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900&auto=format&fit=crop&q=85" alt="Modern luxury villa with pool"><span class="tag">FEATURED</span><button class="save" aria-label="Save Willow House" aria-pressed="false">♡</button></div><div class="property-meta"><span>VILLA · WHITEFIELD</span><span>FOR SALE</span></div><h3>Willow House</h3><p>4 Bed · 4 Bath · 3,200 sq.ft.</p><div class="property-bottom"><strong>₹ 3.85 Cr</strong><a href="#contact" aria-label="Enquire about Willow House">${arrow}</a></div></article>
<article class="property-card"><div class="property-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&auto=format&fit=crop&q=85" alt="Refined contemporary apartment interior"><span class="tag">NEW LISTING</span><button class="save" aria-label="Save The Linden" aria-pressed="false">♡</button></div><div class="property-meta"><span>APARTMENT · INDIRANAGAR</span><span>FOR SALE</span></div><h3>The Linden</h3><p>3 Bed · 3 Bath · 1,850 sq.ft.</p><div class="property-bottom"><strong>₹ 2.40 Cr</strong><a href="#contact" aria-label="Enquire about The Linden">${arrow}</a></div></article>
<article class="property-card"><div class="property-image"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&auto=format&fit=crop&q=85" alt="Minimalist modern house surrounded by greenery"><span class="tag">PRIVATE LISTING</span><button class="save" aria-label="Save Garden House" aria-pressed="false">♡</button></div><div class="property-meta"><span>VILLA · SARJAPUR</span><span>FOR SALE</span></div><h3>Garden House</h3><p>4 Bed · 5 Bath · 3,600 sq.ft.</p><div class="property-bottom"><strong>₹ 4.20 Cr</strong><a href="#contact" aria-label="Enquire about Garden House">${arrow}</a></div></article>
</div><div class="all-properties"><span>THOUGHTFULLY SELECTED. NEVER JUST A LIST.</span><a href="#contact">VIEW ALL PROPERTIES ${arrow}</a></div></section>
<section class="approach" id="approach"><div class="approach-image"><img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&auto=format&fit=crop&q=85" alt="Beautifully designed home interior with natural light"></div><div class="approach-copy"><p class="eyebrow light"><i></i> THE FORMA DIFFERENCE</p><h2>Less searching.<br><em>More finding.</em></h2><p class="approach-desc">Buying or selling a home is personal. We believe the experience should be too. No pressure, no endless listings — just considered advice and a team that pays attention.</p><div class="steps"><div><span>01</span><p><strong>We start with you</strong><small>Your plans, priorities and non-negotiables come first.</small></p></div><div><span>02</span><p><strong>We make it considered</strong><small>A focused shortlist, honest insight and local expertise.</small></p></div><div><span>03</span><p><strong>We see it through</strong><small>Clear communication from first viewing to final keys.</small></p></div></div><a class="btn btn-outline" href="#contact">Get to know us ${arrow}</a></div></section>
<section class="neighbourhoods section" id="neighbourhoods"><div class="section-heading"><div><p class="eyebrow"><i></i> KNOW THE FEEL OF A PLACE</p><h2>Find your kind<br>of <em>neighbourhood.</em></h2></div><p>A home is more than its four walls. It's the morning walk, the familiar café, and the feeling of being right where you belong.</p></div><div class="neighbour-grid"><a class="neighbour n1" href="#contact"><img src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900&auto=format&fit=crop&q=80" alt="Tree-lined residential street"><span>01 / ESTABLISHED & CONNECTED</span><strong>Indiranagar ${arrow}</strong></a><a class="neighbour n2" href="#contact"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&auto=format&fit=crop&q=80" alt="Modern home in a leafy neighbourhood"><span>02 / SPACE TO GROW</span><strong>Whitefield ${arrow}</strong></a><a class="neighbour n3" href="#contact"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&auto=format&fit=crop&q=80" alt="Contemporary residential architecture"><span>03 / CALM & CONNECTED</span><strong>Sarjapur ${arrow}</strong></a></div></section>
<section class="journal" id="journal"><div class="journal-copy"><p class="eyebrow"><i></i> THE FORMA JOURNAL</p><h2>A little more<br><em>perspective.</em></h2><p>Good decisions come from good information. Explore our notes on finding, choosing and making a place your own.</p><a class="simple-link" href="#contact">MORE FROM THE JOURNAL ${arrow}</a></div><article class="journal-feature"><img src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1000&auto=format&fit=crop&q=85" alt="Warm minimal living room"><div><span>THE BUYER'S NOTEBOOK · 6 MIN READ</span><h3>Beyond the floor plan: what makes a home feel right?</h3><a href="#contact">READ THE STORY ${arrow}</a></div></article></section>
<section class="contact" id="contact"><div class="contact-ring"></div><div class="contact-content"><p class="eyebrow light"><i></i> YOUR NEXT CHAPTER STARTS HERE</p><h2>Let's find<br><em>your place.</em></h2><p>Tell us what home looks like to you. We'll help you take the next step.</p><a class="btn btn-cream" href="mailto:hello@formaestates.in?subject=Property%20enquiry">Start a conversation ${arrow}</a><div class="contact-foot"><span>MON – SAT · 9:30 AM – 6:30 PM</span><span>BENGALURU, INDIA</span></div></div></section>
</main>
<footer class="footer"><div class="footer-top"><a class="brand footer-brand" href="#"><span class="brand-symbol">F<span>.</span></span><span class="brand-name">FORMA<small>ESTATES & PROPERTY</small></span></a><p>Considered homes.<br>Thoughtfully found.</p><div class="footer-contact"><span>LET'S TALK PROPERTY</span><a href="mailto:hello@formaestates.in">hello@formaestates.in</a><a href="tel:+910000000000">+91 00000 00000</a></div><a class="back-top" href="#">BACK TO TOP ↑</a></div><div class="footer-bottom"><span>© <span id="year"></span> FORMA ESTATES · CONCEPT WEBSITE</span><span>PROPERTY, WITH PERSPECTIVE.</span><span>BUILT FOR WHAT'S NEXT ↗</span></div></footer><div class="toast" role="status" aria-live="polite"></div>`;
const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const nav = document.querySelector<HTMLDivElement>(".mobile-nav");
const close = () => {
  toggle?.setAttribute("aria-expanded", "false");
  nav?.classList.remove("open");
  nav?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
};
toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav?.classList.toggle("open", !open);
  nav?.setAttribute("aria-hidden", String(open));
  document.body.classList.toggle("menu-open", !open);
});
nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
document.querySelector("#year")!.textContent = String(new Date().getFullYear());
document.querySelectorAll<HTMLButtonElement>(".save").forEach((button) =>
  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!saved));
    button.textContent = saved ? "♡" : "♥";
  }),
);
document
  .querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')
  .forEach((link) =>
    link.addEventListener("click", () => {
      const toast = document.querySelector<HTMLDivElement>(".toast");
      if (toast) {
        toast.textContent = "Your email app will open with a property enquiry.";
        toast.classList.add("show");
        window.setTimeout(() => toast.classList.remove("show"), 3000);
      }
    }),
  );
