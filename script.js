(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const cfg = window.SITE;
  const labels = { websites: "Websites", design: "Graphic Design", video: "Video Editing", animation: "Animation" };

  /* Mobile menu */
  const menu = $(".menu"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });

  /* Active navigation indicator */
  const navLinks = $$("#nav ul a");
  const sections = navLinks.map(a => $(a.hash));
  const spy = () => {
    const current = sections.filter(s => s.getBoundingClientRect().top <= 140).pop() || sections[0];
    navLinks.forEach(a => a.hash === "#" + current.id
      ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  addEventListener("scroll", spy, { passive: true });
  spy();

  /* Modal (native dialog: traps focus, closes with Escape) */
  const modal = $("#modal"), body = $("#modal-body");
  const openModal = p => {
    $("#modal-title").textContent = p.title + (p.concept ? " (Concept)" : "");
    body.replaceChildren();
    if (p.mp4) {
      const video = el("video", { controls: true, playsInline: true, preload: "metadata", poster: p.thumb, src: p.mp4 });
      video.addEventListener("error", () => {
        const msg = el("p", {}, "This video can't be played here. ");
        if (p.external) msg.append(el("a", { href: p.external, target: "_blank", rel: "noopener", textContent: "Open it in a new tab ↗" }));
        video.replaceWith(msg);
      });
      body.append(video);
      video.play().catch(() => {});
    } else if (p.youtube) {
      body.append(el("iframe", {
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.youtube)}?autoplay=1`,
        title: p.title, allow: "autoplay; fullscreen; encrypted-media; picture-in-picture", allowFullscreen: true
      }));
    } else {
      body.append(el("img", { src: p.image || p.thumb, alt: p.title }));
    }
    body.append(el("p", {}, p.text));
    modal.showModal();
  };
  $(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => body.replaceChildren()); // stops playback

  /* Portfolio */
  const cards = window.PROJECTS.map(p => {
    const playable = p.mp4 || p.youtube;
    const link = !playable && (p.external || p.demo);
    const thumb = el("div", { className: "thumb" },
      el("img", { src: p.thumb, alt: "", loading: "lazy", width: 800, height: 500 }));
    if (p.concept) thumb.append(el("span", { className: "badge", textContent: "Concept" }));
    if (playable) {
      const play = el("button", { type: "button", className: "play", ariaLabel: "Play " + p.title });
      play.addEventListener("click", () => openModal(p));
      thumb.append(play);
    }
    const view = link
      ? el("a", { className: "view", href: link, target: "_blank", rel: "noopener", textContent: "View Project ↗" })
      : el("button", { type: "button", className: "view", textContent: "View Project" });
    if (!link) view.addEventListener("click", () => openModal(p));
    view.setAttribute("aria-label", "View Project: " + p.title);
    const card = el("article", { className: "project reveal" }, thumb,
      el("div", { className: "info" },
        el("p", { className: "cat", textContent: labels[p.category] }),
        el("h3", { textContent: p.title }),
        el("p", { textContent: p.text }),
        view));
    card.dataset.category = p.category;
    return card;
  });
  $("#projects").append(...cards);

  $$(".filters button").forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    $$(".filters button").forEach(b => b.setAttribute("aria-pressed", b === btn));
    cards.forEach(c => { c.hidden = f !== "all" && c.dataset.category !== f; c.classList.add("in"); });
    $("#count").textContent = cards.filter(c => !c.hidden).length + " projects shown";
  }));

  /* Scroll reveal */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    $$(".reveal").forEach(n => io.observe(n));
  } else $$(".reveal").forEach(n => n.classList.add("in"));

  /* Contact details from config.js */
  const phone = cfg.whatsapp.replace(/\D/g, "");
  if (phone) $$('[data-show="whatsapp"]').forEach(n =>
    n.replaceChildren(el("a", { href: "https://wa.me/" + phone, target: "_blank", rel: "noopener", textContent: "+" + phone })));
  if (cfg.email) $$('[data-show="email"]').forEach(n =>
    n.replaceChildren(el("a", { href: "mailto:" + cfg.email, textContent: cfg.email })));
  $$("[data-social]").forEach(n => {
    const url = cfg.social[n.dataset.social];
    const name = { instagram: "Instagram", youtube: "YouTube", linkedin: "LinkedIn" }[n.dataset.social];
    if (url) n.replaceChildren(el("a", { href: url, target: "_blank", rel: "noopener", textContent: name }));
  });

  $$("[data-service]").forEach(a => a.addEventListener("click", () => {
    $('[name="service"]').value = a.dataset.service;
  }));

  /* Contact form: hands the message to WhatsApp or the email app */
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const via = e.submitter?.value || "whatsapp";
    const message = `Name: ${d.name}\nBusiness: ${d.business || "-"}\nEmail: ${d.email}\nService: ${d.service}\n\n${d.details}`;
    const status = $("#status");
    if (via === "whatsapp" && phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      status.textContent = "WhatsApp is opening. Press send there to deliver your message.";
    } else if (via === "email" && cfg.email) {
      location.href = `mailto:${cfg.email}?subject=${encodeURIComponent("Project enquiry: " + d.service)}&body=${encodeURIComponent(message)}`;
      status.textContent = "Your email app is opening. Press send there to deliver your message.";
    } else {
      status.textContent = `Not sent: the studio's ${via === "email" ? "email address" : "WhatsApp number"} hasn't been added yet.`;
    }
  });

  $("#year").textContent = new Date().getFullYear();
})();
