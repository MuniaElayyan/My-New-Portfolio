const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Render sections ---------- */
$("#skillsGrid").innerHTML = skills.map((s, i) => `
  <div class="skill-card reveal" style="--c:${s.c};--d:${(i % 7) * 0.06}s">
    ${s.i ? `<img src="${s.i}" alt="" loading="lazy" class="${s.inv ? "inv" : ""}">` : `<i class="${s.fa}"></i>`}
    <h3>${s.n}</h3>
  </div>`).join("");

$("#projectGrid").innerHTML = projects.map((p, i) => {
  const media = p.video
    ? `<video src="${p.video}" controls muted playsinline preload="metadata" poster="${p.img||""}"></video>`
    : p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">`
    : `<div class="ph">${esc(p.name[0])}</div>`;
  const action = p.private
    ? `<span class="p-private"><i class="fa-solid fa-lock"></i> Private project — promo video only</span>`
    : `<a class="p-link" href="${p.url}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Website</a>`;
  return `<article class="p-card reveal" style="--d:${(i % 3) * 0.1}s">
    <div class="p-media">${media}${p.fs ? `<span class="badge">Full-Stack</span>` : ""}</div>
    <div class="p-body"><small>${esc(p.tag)}</small><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>${action}</div></article>`;
}).join("");

$("#achGrid").innerHTML = achievements.map((a, i) => `
  <article class="ach-card reveal" style="--d:${(i % 3) * 0.12}s">
    <div class="ach-img" data-img="${a.img}" data-t="${esc(a.t)}"><img src="${a.img}" alt="${esc(a.t)}" loading="lazy"></div>
    <div class="ach-body"><h3>${a.logo ? `<img src="${a.logo}" alt="">` : ""}${esc(a.t)}</h3><p>${esc(a.d)}</p>
    <a href="${a.url}" target="_blank" rel="noopener">Visit link <i class="fa-solid fa-arrow-right"></i></a></div>
  </article>`).join("");

$("#certGrid").innerHTML = certs.map((c, i) => `
  <div class="cert-card reveal" style="--d:${(i % 4) * 0.08}s" data-img="${c.f}" data-t="${esc(c.t)}">
    <div class="ci"><img src="${c.f}" alt="${esc(c.t)}" loading="lazy"></div><h3>${esc(c.t)}</h3><p>${esc(c.o)}</p></div>`).join("");

/* ---------- Lightbox ---------- */
const lb = $("#lightbox");
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-img]");
  if (t) { $("#lbImg").src = t.dataset.img; $("#lbImg").alt = t.dataset.t; $("#lbOpen").href = t.dataset.img; lb.hidden = false; }
  else if (e.target === lb || e.target.closest("#lbClose")) lb.hidden = true;
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { lb.hidden = true; $("#chat").hidden = true; } });

/* ---------- Menu ---------- */
const tg = $("#menuToggle"), nl = $("#navLinks");
tg.addEventListener("click", () => { const o = nl.classList.toggle("active"); tg.setAttribute("aria-expanded", o); });
nl.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nl.classList.remove("active")));

/* ---------- Reveal + counters + active link ---------- */
const io = new IntersectionObserver((es) => es.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in"); io.unobserve(en.target);
  en.target.querySelectorAll("[data-count]").forEach((b) => {
    const end = +b.dataset.count; let n = 0; const step = Math.max(1, end / 60);
    const t = setInterval(() => { n = Math.min(end, n + step); b.textContent = Math.round(n); if (n >= end) clearInterval(t); }, 24);
  });
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
const links = [...nl.querySelectorAll("a")];
const so = new IntersectionObserver((es) => es.forEach((en) => {
  if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => so.observe(s));

/* ---------- Cursor glow, hero tilt, parallax ---------- */
const glow = $("#glow"), tilt = $("#tilt"), photo = document.querySelector("#garden .photo");
addEventListener("pointermove", (e) => {
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  if (Math.abs(x) < 1.2 && Math.abs(y) < 1.2) tilt.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`; else tilt.style.transform = "";
});
document.querySelectorAll(".p-card").forEach((c) => {
  c.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); c.style.transform = `translateY(-12px) perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 8}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 8}deg)`; });
  c.addEventListener("pointerleave", () => (c.style.transform = ""));
});
addEventListener("scroll", () => { photo.style.marginTop = scrollY * -0.05 + "px"; }, { passive: true });

/* ---------- Living garden: falling blossoms, petals, fireflies ---------- */
(function garden() {
  const cv = $("#petals"), cx = cv.getContext("2d"); let W, H, items = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; size(); addEventListener("resize", size);
  const mk = (top) => {
    const kind = Math.random() < 0.55 ? "petal" : Math.random() < 0.6 ? "flower" : "fly";
    return { kind, x: Math.random() * W, y: top ? -30 : Math.random() * H, s: kind === "fly" ? 1.5 + Math.random() * 2.5 : 5 + Math.random() * 9,
      vy: kind === "fly" ? -0.12 - Math.random() * 0.25 : 0.25 + Math.random() * 0.7, sw: Math.random() * 6, ph: Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.03, a: 0.35 + Math.random() * 0.5 };
  };
  const N = innerWidth < 700 ? 38 : 80; for (let i = 0; i < N; i++) items.push(mk(false));
  const flower = (s) => { cx.fillStyle = "#fffdf2"; for (let i = 0; i < 5; i++) { cx.rotate(1.2566); cx.beginPath(); cx.ellipse(0, -s * 0.55, s * 0.36, s * 0.55, 0, 0, 6.3); cx.fill(); } cx.fillStyle = "#e9d27a"; cx.beginPath(); cx.arc(0, 0, s * 0.2, 0, 6.3); cx.fill(); };
  let t = 0;
  (function frame() {
    t += 0.01; cx.clearRect(0, 0, W, H);
    items.forEach((p, i) => {
      p.y += p.vy; p.x += Math.sin(t * 2 + p.ph) * (p.kind === "fly" ? 0.5 : 0.6) * (p.sw / 6 + 0.4); p.r += p.vr;
      if (p.y > H + 30 || p.y < -40) items[i] = mk(p.kind !== "fly"), items[i].y = p.kind === "fly" ? H + 20 : -30;
      cx.save(); cx.translate(p.x, p.y); cx.globalAlpha = p.a;
      if (p.kind === "fly") { const g = cx.createRadialGradient(0, 0, 0, 0, 0, p.s * 5); g.addColorStop(0, "rgba(255,244,190," + (0.6 + 0.4 * Math.sin(t * 5 + p.ph)) + ")"); g.addColorStop(1, "rgba(255,244,190,0)"); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, p.s * 5, 0, 6.3); cx.fill(); }
      else { cx.rotate(p.r); if (p.kind === "petal") { cx.fillStyle = "#fffaf0"; cx.beginPath(); cx.ellipse(0, 0, p.s * 0.55, p.s * 0.9, 0, 0, 6.3); cx.fill(); } else flower(p.s); }
      cx.restore();
    });
    requestAnimationFrame(frame);
  })();
})();

/* ---------- Contact form ----------
   Paste your free Web3Forms access key between the quotes (get it at web3forms.com). Leave empty to use FormSubmit. */
const WEB3FORMS_KEY = "";
(function () {
  const f = $("#contactForm"), n = $("#formNote");
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); const b = f.querySelector("button"), o = b.innerHTML; b.disabled = true; b.textContent = "Sending…";
    try {
      let ok, msg;
      if (WEB3FORMS_KEY) {
        const d = Object.fromEntries(new FormData(f)); 
        const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: "New message from your portfolio website", from_name: "Portfolio Website", name: d.Name, email: d.Email, message: d.Message }) });
        const j = await r.json().catch(() => ({})); ok = r.ok && j.success === true; msg = j.message;
      } else {
        const r = await fetch("https://formsubmit.co/ajax/6eb04e8aa535860a4d73980fdf4e3872", { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) });
        const j = await r.json().catch(() => ({})); ok = r.ok && String(j.success) === "true"; msg = j.message;
      }
      if (!ok) throw new Error(msg || "failed");
      n.textContent = "Thank you! Your message reached Munia’s inbox 🍃"; f.reset();
    } catch (err) { n.textContent = "Couldn’t send right now — please email muniaelayyan2024@gmail.com directly. (" + err.message + ")"; console.warn("Contact form:", err.message); }
    b.disabled = false; b.innerHTML = o;
  });
})();

/* ---------- AI assistant (uses /api/chat; falls back to built-in answers) ---------- */
(function () {
  const box = $("#chat"), body = $("#chatBody"), input = $("#chatInput"), history = [];
  const CONTACT = [["fa-solid fa-envelope", "Email", "mailto:muniaelayyan2024@gmail.com"], ["fab fa-linkedin-in", "LinkedIn", "https://www.linkedin.com/in/muniaelayyan/"], ["fab fa-github", "GitHub", "https://github.com/MuniaElayyan"], ["fab fa-instagram", "Instagram", "https://www.instagram.com/muniaelayyan2026/"]];
  const logo = (n) => { const s = skills.find((x) => x.n.toLowerCase() === n.trim().toLowerCase()); if (!s) return ""; return `<span class="sk" style="--c:${s.c}">${s.i ? `<img src="${s.i}" alt="" class="${s.inv ? "inv" : ""}">` : `<i class="${s.fa}"></i>`}${esc(s.n)}</span>`; };
  const rich = (t) => {
    let h = esc(t);
    h = h.replace(/\[\[skills:([^\]]+)\]\]/gi, (_, l) => `<div class="sks">${l.split(",").map(logo).join("")}</div>`);
    h = h.replace(/\[\[contact(?::([^\]]*))?\]\]/gi, (_, w) => { const want = w ? w.toLowerCase().split(",").map((x) => x.trim()) : null; const L = want ? CONTACT.filter(([, n]) => want.includes(n.toLowerCase())) : CONTACT; return `<div class="cbs${L.length === 1 ? " one" : ""}">${(L.length ? L : CONTACT).map(([i, n, u]) => `<a class="cb" href="${u}" target="_blank" rel="noopener"><i class="${i}"></i>${n}</a>`).join("")}</div>`; });
    h = h.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="ln" href="$2" target="_blank" rel="noopener">$1 ↗</a>').replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    return h.split("\n").map((l) => /^\s*[-•]\s+/.test(l) ? `<div class="li">${l.replace(/^\s*[-•]\s+/, "")}</div>` : /^<div/.test(l) ? l : l.trim() ? `<p>${l}</p>` : "").join("");
  };
  const add = (txt, who) => { const d = document.createElement("div"); d.className = "msg " + who; who === "me" ? (d.textContent = txt) : (d.innerHTML = rich(txt)); body.append(d); body.scrollTop = body.scrollHeight; return d; };
  const open = () => { box.hidden = false; if (!body.children.length) add("Hi! I’m Munia’s AI assistant 🌸\nAsk me about her, her skills, projects or certificates.\nمرحبًا! اسألني عن منية ومهاراتها ومشاريعها وشهاداتها.", "bot"); input.focus(); };
  const bub = $("#bubble"); let gone = false;
  const hideBubble = () => { if (gone) return; gone = true; bub.classList.add("out"); setTimeout(() => (bub.hidden = true), 400); };
  setTimeout(() => { if (!gone) bub.hidden = false; }, 1800); setTimeout(hideBubble, 12000);
  $("#bubbleX").onclick = (e) => { e.stopPropagation(); hideBubble(); };
  bub.onclick = () => { hideBubble(); open(); };
  $("#chatFab").onclick = () => { hideBubble(); box.hidden ? open() : (box.hidden = true); };
  $("#chatClose").onclick = () => (box.hidden = true);
  $("#chips").innerHTML = ["Who is Munia?", "Her tech stack", "Projects", "Certificates", "Contact Munia"].map((q) => `<button type="button">${q}</button>`).join("");
  $("#chips").onclick = (e) => { if (e.target.tagName === "BUTTON") send(e.target.textContent); };
  const local = (q) => {
    const ar = /[\u0600-\u06FF]/.test(q), pf = [["Instagram", /instagram|insta|انستا|إنستا|انستغرام|إنستغرام/i], ["LinkedIn", /linkedin|لينكد|لنكد/i], ["GitHub", /github|جيت ?هب|غيت ?هب/i], ["Email", /e-?mail|بريد|ايميل|إيميل/i]].filter(([, re]) => re.test(q));
    if (pf.length) return (ar ? "📬 تفضّل الرابط:\n" : "📬 Here you go:\n") + `[[contact: ${pf.map((x) => x[0]).join(",")}]]`;
    const m = (ar ? faqAr : faq).find(([re]) => re.test(q));
    return m ? m[1] : ar ? "أستطيع الإجابة عن منية فقط 🌸 اسألني عن مهاراتها أو مشاريعها أو شهاداتها أو طرق التواصل معها." : "I only know about Munia 🌸 Try asking about her skills, projects, certificates, or how to reach her.";
  };
  async function send(q) {
    q = q.trim(); if (!q) return; add(q, "me"); input.value = ""; history.push({ role: "user", content: q });
    const t = add("", "bot typing"); t.innerHTML = "<span></span><span></span><span></span>";
    let ans;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-10) }) });
      if (!r.ok) throw 0; ans = (await r.json()).reply;
    } catch { await new Promise((s) => setTimeout(s, 600)); ans = local(q); }
    t.classList.remove("typing"); t.innerHTML = rich(ans); history.push({ role: "assistant", content: ans }); body.scrollTop = body.scrollHeight;
  }
  $("#chatForm").onsubmit = (e) => { e.preventDefault(); send(input.value); };
})();
