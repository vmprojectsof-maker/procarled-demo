// Pro CarLed demo: interacción y animación
(() => {
  const D = window.PCL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const HAS_GSAP = !!(window.gsap && window.ScrollTrigger);
  const DEMO_WA = D.WA === "50400000000"; // número pendiente: en el demo mostramos el mensaje en vez de abrir WhatsApp
  const money = (n) => "L " + n.toLocaleString("en-US");
  const waUrl = (msg) => `https://wa.me/${D.WA}?text=${encodeURIComponent(msg)}`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // ---------- toast ----------
  const toastEl = $(".toast");
  let toastT;
  function toast(text, ms = 3200) {
    toastEl.textContent = text;
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("is-on"), ms);
  }

  // ---------- WhatsApp y redes ----------
  function openWA(msg) {
    if (DEMO_WA) { toast("Demo: aquí se abre WhatsApp con el mensaje «" + msg + "»", 4200); return; }
    window.open(waUrl(msg), "_blank", "noopener");
  }
  function wireWA(a, msg) {
    a.dataset.wa = msg;
    a.href = waUrl(msg);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-wa]");
    if (!a) return;
    e.preventDefault();
    openWA(a.dataset.wa);
  });
  $$("[data-wa]").forEach((a) => wireWA(a, a.dataset.wa));
  $$('[data-social="facebook"]').forEach((a) => (a.href = D.facebook));
  $$('[data-social="tiktok"]').forEach((a) => (a.href = D.tiktok));
  $$('[data-social="email"]').forEach((a) => (a.href = "mailto:" + D.email));
  const fm = $(".footer-mail"); if (fm) fm.textContent = D.email;

  // ---------- sin librerías (sin red): todo visible ----------
  if (!HAS_GSAP) {
    document.documentElement.classList.add("no-js");
    $("#intro")?.remove();
    document.body.classList.remove("is-intro");
  }

  // ---------- scroll suave ----------
  let lenis = null;
  if (HAS_GSAP) {
    gsap.registerPlugin(ScrollTrigger);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (window.Lenis && !REDUCED) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }
  }
  const scrollTo = (target) => {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.dataset.wa !== undefined) return;
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    e.preventDefault();
    closeMenu();
    scrollTo(id === "#top" ? document.body : id);
  });

  // ---------- intro: el logo se enciende ----------
  function endIntro() {
    document.body.classList.remove("is-intro");
    $("#intro")?.remove();
    lenis?.start();
    ScrollTrigger.refresh();
    setTimeout(showTeaser, 6000);
  }
  if (HAS_GSAP) {
    const intro = $("#intro");
    if (REDUCED) {
      gsap.to(intro, { opacity: 0, duration: 0.4, delay: 0.3, onComplete: endIntro });
    } else {
      const pro = $$(".pro b", intro), car = $$(".car b", intro), sq = $$(".logo-sq i", intro);
      const tl = gsap.timeline({ delay: 0.25, onComplete: endIntro });
      tl.to(sq, { scale: 1, duration: 0.45, stagger: 0.11, ease: "back.out(2.4)" })
        .to(sq[1], { keyframes: [{ opacity: 0.2 }, { opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }], duration: 0.4 }, "-=.1")
        // PRO parpadea como un faro que enciende
        .to(pro, { keyframes: [{ opacity: 0.9 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], duration: 0.55, stagger: 0.07, ease: "none" }, "-=.25")
        .to(pro, { textShadow: "0 0 34px rgba(227,27,35,.75)", duration: 0.4 }, "-=.2")
        .fromTo(car, { opacity: 0, yPercent: 60 }, { opacity: 1, yPercent: 0, duration: 0.55, stagger: 0.07, ease: "power3.out" }, "-=.45")
        .to(".intro-sweep", { x: "120%", duration: 0.9, ease: "power2.inOut" }, "-=.1")
        .to(".intro-tag", { opacity: 1, letterSpacing: "0.22em", duration: 0.7, ease: "power2.out" }, "<")
        .to(".intro-lamp", { opacity: 1, scale: 1, duration: 0.35, stagger: 0.08, ease: "back.out(3)" }, "+=.05")
        .to(".intro-lamp", { scale: 26, duration: 0.6, ease: "power3.in" }, "+=.15")
        .to(".intro-flash", { opacity: 1, duration: 0.35, ease: "power2.in" }, "-=.3")
        .set(".intro-stack, .intro-lamp, .intro-skip", { opacity: 0 })
        .set(intro, { background: "transparent" })
        .fromTo(".hero-photo", { scale: 1.2 }, { scale: 1.08, duration: 1.2, ease: "power3.out", clearProps: "transform" })
        .to(".intro-flash", { opacity: 0, duration: 0.9, ease: "power2.out" }, "<")
        .from(".beat--a > *", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "<.15")
        .from(".nav, .hero-switch, .scroll-hint", { opacity: 0, y: -10, duration: 0.6, clearProps: "opacity,transform" }, "<.2");
      $(".intro-skip").addEventListener("click", () => tl.progress(1));
      intro.addEventListener("dblclick", () => tl.progress(1));
    }
  }

  // ---------- hero: de halógeno a LED con el scroll ----------
  const hero = $("#hero");
  const beats = $$(".beat");
  let heroP = 0, heroVisible = true;
  function setHero(progress) {
    const p = clamp((progress - 0.12) / 0.5, 0, 1);
    heroP = p;
    hero.style.setProperty("--p", p.toFixed(3));
    const idx = progress < 0.3 ? 0 : progress < 0.6 ? 1 : 2;
    beats.forEach((b, i) => b.classList.toggle("is-on", i === idx));
  }
  if (HAS_GSAP) {
    ScrollTrigger.create({
      trigger: hero, start: "top top", end: "bottom bottom",
      onUpdate: (s) => setHero(s.progress),
      onToggle: (s) => (heroVisible = s.isActive || s.progress < 1),
    });
  } else setHero(1);

  // polvo en el haz de luz
  (function dust() {
    const c = $(".hero-dust");
    if (!c || REDUCED) return;
    const ctx = c.getContext("2d");
    const N = innerWidth < 820 ? 55 : 130;
    let W, H, dpr;
    const parts = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, s: Math.random() * 2 + 0.6, ph: Math.random() * 6.28 }));
    const size = () => { dpr = Math.min(devicePixelRatio, 1.5); W = c.width = c.clientWidth * dpr; H = c.height = c.clientHeight * dpr; };
    size(); addEventListener("resize", size);
    const hal = [255, 176, 92], led = [220, 239, 255];
    function frame(t) {
      requestAnimationFrame(frame);
      if (!heroVisible || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      const k = heroP, col = hal.map((h, i) => Math.round(h + (led[i] - h) * k));
      for (const p of parts) {
        p.y -= 0.00025 * p.z * (1 + k);
        p.x += Math.sin(t * 0.0004 + p.ph) * 0.0003;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        // más visibles dentro del haz (centro-abajo)
        const beam = Math.exp(-((p.x - 0.42) ** 2) / 0.06) * (0.4 + p.y * 0.6);
        const a = (0.05 + 0.55 * k) * beam * p.z;
        if (a < 0.01) continue;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${a.toFixed(3)})`;
        ctx.arc(p.x * W, p.y * H, p.s * dpr * p.z, 0, 6.283);
        ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  })();

  // ---------- títulos que suben palabra por palabra + revelados ----------
  if (HAS_GSAP) {
    $$("[data-split]").forEach((h) => {
      h.innerHTML = h.textContent.trim().split(/\s+/).map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
      if (REDUCED) return;
      gsap.from($$(".w > span", h), { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 85%" } });
    });
    if (REDUCED) document.documentElement.classList.add("reduced");
    else ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%", once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }),
    });
  }

  // ---------- navegación: aparece al subir, se esconde al bajar ----------
  const nav = $(".nav"), bar = $(".progress");
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("is-solid", y > 40);
    if (!menuOpen) nav.classList.toggle("is-hidden", y > 160 && y > lastY + 2);
    if (y < lastY - 2) nav.classList.remove("is-hidden");
    lastY = y;
  }
  addEventListener("scroll", onScroll, { passive: true });
  if (HAS_GSAP) {
    $$(".nav-links a").forEach((a) => {
      const sec = $(a.getAttribute("href"));
      if (sec) ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: (s) => a.classList.toggle("is-active", s.isActive) });
    });
  }

  // menú móvil
  const burger = $(".nav-burger"), menu = $(".menu");
  let menuOpen = false;
  function closeMenu() {
    menuOpen = false; menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false"); lenis?.start();
  }
  burger.addEventListener("click", () => {
    if (menuOpen) return closeMenu();
    menuOpen = true; menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true"); nav.classList.remove("is-hidden"); lenis?.stop();
  });

  // ---------- luz que sigue al cursor ----------
  if (FINE && !REDUCED) {
    const cl = $(".cursor-light");
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; document.body.classList.add("has-cursor"); }, { passive: true });
    document.addEventListener("pointerleave", () => document.body.classList.remove("has-cursor"));
    (function loop() { x += (tx - x) * 0.12; y += (ty - y) * 0.12; cl.style.transform = `translate(${x}px, ${y}px)`; requestAnimationFrame(loop); })();
  }

  // ---------- comparador: carretera de noche dibujada en canvas ----------
  (function compare() {
    const box = $(".compare");
    const cLed = $(".compare-led"), cHal = $(".compare-hal");
    const handle = $(".compare-handle");
    const xLed = cLed.getContext("2d"), xHal = cHal.getContext("2d");
    let W = 0, H = 0, visible = false, x = 50;

    const size = () => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      W = box.clientWidth * dpr; H = box.clientHeight * dpr;
      [cLed, cHal].forEach((c) => { c.width = W; c.height = H; });
    };
    size(); addEventListener("resize", size);

    // árboles fijos al costado del camino
    const trees = Array.from({ length: 26 }, (_, i) => ({ side: i % 2 ? 1 : -1, off: Math.random() * 2.2, u: 1.75 + Math.random() * 1.6, h: 2.6 + Math.random() * 2.4 }));

    function scene(ctx, led, t) {
      const reach = led ? 26 : 7, amp = led ? 1.35 : 0.7, spread = led ? 2.8 : 0.8;
      const col = led ? [220, 239, 255] : [255, 172, 88];
      const hy = H * 0.4, vx = W * 0.5, roadW = W * 0.44;
      const proj = (d, u) => { const f = 1.2 / d; return [vx + u * roadW * f, hy + (H - hy) * f, f]; };
      const lit = (d, u) => {
        const along = Math.pow(clamp(1 - (d - 1.2) / reach, 0, 1), 1.5);
        const side = clamp(1 - Math.max(0, Math.abs(u) - 0.8) / spread, 0, 1);
        return along * side * amp;
      };
      const rgb = (base, l, k) => `rgb(${base.map((b, i) => Math.round(clamp(b + col[i] * l * k, 0, 255))).join(",")})`;

      // cielo y suelo
      const sky = ctx.createLinearGradient(0, 0, 0, hy);
      sky.addColorStop(0, "#04060a"); sky.addColorStop(1, "#0b0f17");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hy);
      ctx.fillStyle = "#06070a"; ctx.fillRect(0, hy, W, H - hy);

      const quad = (a, b, c, d2, fill) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d2[0], d2[1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };

      // calle y orillas, por franjas
      for (let d = 1.2; d < 90; d *= 1.07) {
        const d2 = d * 1.07 + 0.01;
        const l = lit(d, 0);
        quad(proj(d, -1), proj(d, 1), proj(d2, 1), proj(d2, -1), rgb([14, 16, 20], l, 0.3));
        for (const s of [-1, 1]) {
          const lv = lit(d, 1.8 * s);
          quad(proj(d, s), proj(d, 3.4 * s), proj(d2, 3.4 * s), proj(d2, s), rgb([8, 11, 9], lv, 0.16));
          // línea de orilla
          const le = lit(d, 0.96 * s);
          quad(proj(d, 0.93 * s), proj(d, 0.97 * s), proj(d2, 0.97 * s), proj(d2, 0.93 * s), rgb([22, 22, 24], le, 0.85));
        }
      }
      // líneas del centro, en movimiento
      const speed = 5, gap = 3.2, len = 1.4, shift = (t * speed) % gap;
      for (let d = 1.2 + gap - shift; d < 70; d += gap) {
        const l = lit(d, 0);
        quad(proj(d, -0.025), proj(d, 0.025), proj(d + len, 0.025), proj(d + len, -0.025), rgb([40, 36, 26], l, 0.9));
      }
      // árboles (de lejos a cerca)
      const cycle = 26 * 2.2, tshift = (t * speed) % cycle;
      const tl = trees.map((tr, i) => ({ ...tr, d: ((i * 2.2 + tr.off - tshift) % cycle + cycle) % cycle + 1.4 })).sort((a, b) => b.d - a.d);
      for (const tr of tl) {
        const u = tr.u * tr.side, [bx, by, f] = proj(tr.d, u);
        const hpx = tr.h * (H - hy) * f * 0.55, wpx = hpx * 0.32;
        const l = lit(tr.d, u);
        ctx.fillStyle = rgb([5, 8, 7], l, 0.55);
        ctx.beginPath(); ctx.moveTo(bx, by - hpx); ctx.lineTo(bx + wpx, by - hpx * 0.12); ctx.lineTo(bx - wpx, by - hpx * 0.12); ctx.closePath(); ctx.fill();
        ctx.fillRect(bx - wpx * 0.08, by - hpx * 0.14, wpx * 0.16, hpx * 0.14);
      }
      // señal reflectiva: solo aparece si la luz llega
      const sd = 30 - ((t * speed) % 32);
      if (sd > 1.6) {
        const u = 1.3, [sx, sy, f] = proj(sd, u);
        const l = lit(sd, u), post = (H - hy) * f * 0.9, r = (H - hy) * f * 0.22;
        const b = clamp(l * 2.4, 0.03, 1);
        ctx.fillStyle = `rgb(${Math.round(40 * b)},${Math.round(40 * b)},${Math.round(42 * b)})`;
        ctx.fillRect(sx - r * 0.06, sy - post, r * 0.12, post);
        ctx.beginPath(); ctx.moveTo(sx, sy - post - r); ctx.lineTo(sx + r, sy - post); ctx.lineTo(sx, sy - post + r); ctx.lineTo(sx - r, sy - post); ctx.closePath();
        ctx.fillStyle = `rgb(${Math.round(255 * b)},${Math.round(196 * b)},${Math.round(30 * b)})`; ctx.fill();
        if (b > 0.3) {
          ctx.strokeStyle = `rgba(20,16,8,${b})`; ctx.lineWidth = Math.max(1, r * 0.12);
          ctx.beginPath(); ctx.moveTo(sx - r * 0.35, sy - post + r * 0.3); ctx.quadraticCurveTo(sx + r * 0.1, sy - post + r * 0.2, sx + r * 0.05, sy - post - r * 0.1); ctx.quadraticCurveTo(sx, sy - post - r * 0.35, sx + r * 0.35, sy - post - r * 0.35); ctx.stroke();
        }
      }
      // brillo del faro sobre el asfalto
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(vx, H * 1.02, 0, vx, H * 1.02, H * (led ? 0.95 : 0.55));
      g.addColorStop(0, `rgba(${col},${led ? 0.26 : 0.2})`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      // cofre del carro
      ctx.beginPath(); ctx.moveTo(-10, H + 5); ctx.quadraticCurveTo(W * 0.5, H * 0.86, W + 10, H + 5); ctx.closePath();
      ctx.fillStyle = "#020304"; ctx.fill();
      ctx.strokeStyle = `rgba(${col},0.18)`; ctx.lineWidth = 2; ctx.stroke();
    }

    let t0 = performance.now();
    (function loop(now) {
      requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const t = REDUCED ? 1.5 : (now - t0) / 1000;
      scene(xLed, true, t); scene(xHal, false, t);
    })(t0);
    // un primer cuadro aunque todavía no esté visible
    scene(xLed, true, 1.5); scene(xHal, false, 1.5);
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(box);

    const setX = (v) => {
      x = clamp(v, 3, 97);
      box.style.setProperty("--x", x + "%");
      handle.setAttribute("aria-valuenow", Math.round(x));
    };
    const fromEvent = (e) => { const r = box.getBoundingClientRect(); setX(((e.clientX - r.left) / r.width) * 100); };
    let drag = false, intro;
    box.addEventListener("pointerdown", (e) => { drag = true; intro?.kill(); box.classList.add("is-drag"); box.setPointerCapture(e.pointerId); fromEvent(e); });
    box.addEventListener("pointermove", (e) => drag && fromEvent(e));
    const up = () => { drag = false; box.classList.remove("is-drag"); };
    box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
    handle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { setX(x - 5); e.preventDefault(); }
      if (e.key === "ArrowRight") { setX(x + 5); e.preventDefault(); }
    });
    setX(50);
    if (HAS_GSAP && !REDUCED) {
      const o = { v: 88 };
      ScrollTrigger.create({ trigger: box, start: "top 70%", once: true, onEnter: () => {
        intro = gsap.timeline().fromTo(o, { v: 88 }, { v: 22, duration: 1.6, ease: "power2.inOut", onUpdate: () => setX(o.v) })
          .to(o, { v: 50, duration: 1, ease: "power2.inOut", onUpdate: () => setX(o.v) });
      } });
    }
  })();

  // ---------- buscador: ¿qué LED usa mi carro? ----------
  (function finder() {
    const sM = $("#f-marca"), sMo = $("#f-modelo"), sA = $("#f-anio");
    const lens = $(".lens"), code = $(".lens-code"), label = $(".lens-label");
    const empty = $(".finder-empty"), hit = $(".finder-hit");
    const marcas = [...new Set(D.fitment.map((f) => f.marca))].sort();
    sM.innerHTML += marcas.map((m) => `<option>${m}</option>`).join("");
    const opts = (sel, list, ph) => { sel.innerHTML = `<option value="">${ph}</option>` + list.map((v) => `<option>${v}</option>`).join(""); sel.disabled = !list.length; };
    const reset = () => { lens.dataset.state = "off"; code.textContent = "?"; label.textContent = "Tu medida"; empty.hidden = false; hit.hidden = true; };

    sM.addEventListener("change", () => {
      const mods = [...new Set(D.fitment.filter((f) => f.marca === sM.value).map((f) => f.modelo))].sort();
      opts(sMo, mods, sM.value ? "Elegí el modelo" : "Primero la marca");
      opts(sA, [], "Primero el modelo"); reset();
    });
    sMo.addEventListener("change", () => {
      const rows = D.fitment.filter((f) => f.marca === sM.value && f.modelo === sMo.value);
      const years = [];
      rows.forEach((r) => { for (let y = r.hasta; y >= r.desde; y--) years.push(y); });
      opts(sA, [...new Set(years)].sort((a, b) => b - a), sMo.value ? "Elegí el año" : "Primero el modelo"); reset();
    });
    sA.addEventListener("change", () => {
      const y = +sA.value;
      const row = D.fitment.find((f) => f.marca === sM.value && f.modelo === sMo.value && y >= f.desde && y <= f.hasta);
      if (!row) return reset();
      show(row, y);
    });

    function show(row, y) {
      const car = `${row.marca} ${row.modelo} ${y}`;
      const slots = row.baja === row.alta ? [["Baja y alta", row.baja]] : [["Luz baja", row.baja], ["Luz alta", row.alta]];
      if (row.neblinero) slots.push(["Neblineros", row.neblinero]);
      $(".finder-car").textContent = car;
      const wrap = $(".finder-slots");
      wrap.innerHTML = slots.map(([n, c], i) => `<button type="button" class="slot${i ? "" : " is-on"}" data-code="${c}" data-name="${n}"><small>${n}</small><strong>${c}</strong></button>`).join("");
      $$(".slot", wrap).forEach((b) => b.addEventListener("click", () => {
        $$(".slot", wrap).forEach((x) => x.classList.toggle("is-on", x === b));
        pick(b.dataset.code, b.dataset.name, car);
      }));
      empty.hidden = true; hit.hidden = false;
      pick(slots[0][1], slots[0][0], car);
      if (HAS_GSAP && !REDUCED) gsap.from(".finder-hit > *", { opacity: 0, y: 16, stagger: 0.08, duration: 0.6, ease: "power3.out" });
    }
    function pick(c, name, car) {
      const b = D.bulbs[c];
      code.textContent = c; label.textContent = name;
      // el lente parpadea y se enciende
      lens.dataset.state = "off";
      if (HAS_GSAP && !REDUCED) {
        const st = (v) => () => (lens.dataset.state = v);
        gsap.timeline().call(st("on"), null, 0.08).call(st("off"), null, 0.16).call(st("on"), null, 0.26).call(st("off"), null, 0.32).call(st("on"), null, 0.42);
      } else lens.dataset.state = "on";
      const buy = $(".finder-buy");
      $("img", buy).src = b.imgs[0];
      $("img", buy).alt = "LED Premium " + c;
      $(".finder-prod", buy).textContent = `LED Premium ${c}`;
      $(".price-now", buy).textContent = money(D.bulbPrice);
      $(".price-old", buy).textContent = money(D.bulbOld);
      wireWA($(".btn", buy), `Hola Pro CarLed, quiero el LED Premium ${c} para mi ${car} (${name.toLowerCase()}).`);
    }
  })();

  // ---------- catálogo ----------
  (function catalog() {
    const card = $(".hero-card"), img = $(".hc-img", card), codeEl = $(".hc-code", card), use = $(".hc-use", card), buy = $(".hc-buy", card);
    const sizes = $(".sizes", card);
    const codes = ["H4", "H7", "H11", "H13", "H1", "9005", "9006", "9007"].filter((c) => D.bulbs[c]);
    sizes.innerHTML = codes.map((c, i) => `<button type="button" class="size" role="radio" aria-checked="${i === 0}" data-code="${c}">${c}</button>`).join("");
    function setBulb(c, animate) {
      const b = D.bulbs[c];
      $$(".size", sizes).forEach((s) => s.setAttribute("aria-checked", String(s.dataset.code === c)));
      use.textContent = b.use;
      wireWA(buy, `Hola Pro CarLed, quiero el LED Premium ${c} (L ${D.bulbPrice.toLocaleString("en-US")}).`);
      if (animate && HAS_GSAP && !REDUCED) {
        gsap.timeline()
          .to(img, { opacity: 0, duration: 0.18, onComplete: () => (img.src = b.imgs[0]) })
          .to(img, { opacity: 1, duration: 0.35 }, "+=.05");
        gsap.fromTo(codeEl, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: "back.out(2)", onStart: () => (codeEl.textContent = c) });
      } else { img.src = b.imgs[0]; codeEl.textContent = c; }
    }
    sizes.addEventListener("click", (e) => { const s = e.target.closest(".size"); if (s) setBulb(s.dataset.code, true); });
    sizes.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const all = $$(".size", sizes), i = all.indexOf(document.activeElement);
      const n = all[(i + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
      n.focus(); setBulb(n.dataset.code, true); e.preventDefault();
    });
    setBulb(codes[0], false);

    // resto de productos (disponibles primero)
    const list = $(".products");
    const items = [...D.others].sort((a, b) => b.stock - a.stock);
    list.innerHTML = items.map((p) => `
      <article class="prod${p.stock ? "" : " is-out"}" data-cat="${p.cat}">
        <div class="prod-media">
          <img src="${p.imgs[0]}" alt="${p.name}" loading="lazy" /><img src="${p.imgs[1]}" alt="" loading="lazy" />
          ${p.stock ? (p.old ? `<span class="badge badge--accent">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : "") : `<span class="badge badge--out">Agotado</span>`}
        </div>
        <div class="prod-body">
          <h3>${p.name}</h3>
          <p class="note">${p.note}</p>
          <p class="price"><span class="price-now">${money(p.price)}</span>${p.old ? ` <s class="price-old">${money(p.old)}</s>` : ""}</p>
          <a class="btn ${p.stock ? "btn--accent" : "btn--ghost"}" href="#" data-wa="${p.stock ? `Hola Pro CarLed, quiero el ${p.name} (${money(p.price)}).` : `Hola Pro CarLed, avísenme cuando llegue el ${p.name}.`}" target="_blank" rel="noopener">${p.stock ? "Pedir por WhatsApp" : "Avisarme cuando llegue"}</a>
        </div>
      </article>`).join("");
    $$("[data-wa]", list).forEach((a) => wireWA(a, a.dataset.wa));

    const grid = $(".catalog-grid");
    function markWide() {
      const vis = $$(".prod", list).filter((p) => !p.classList.contains("is-hidden"));
      $$(".prod", list).forEach((p) => p.classList.remove("is-wide"));
      if (!grid.classList.contains("only-others") && vis[0]) vis[0].classList.add("is-wide");
    }
    $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      $$(".chip").forEach((c) => c.classList.toggle("is-on", c === chip));
      grid.classList.toggle("only-bulbs", f === "bombillos");
      grid.classList.toggle("only-others", f === "proyectores" || f === "neblineros");
      card.style.display = f === "todos" || f === "bombillos" ? "" : "none";
      list.style.display = f === "bombillos" ? "none" : "";
      $$(".prod", list).forEach((p) => p.classList.toggle("is-hidden", !(f === "todos" || p.dataset.cat === f)));
      markWide();
      if (HAS_GSAP && !REDUCED) gsap.fromTo([card, ...$$(".prod:not(.is-hidden)", list)].filter((el) => el.offsetParent), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: "power3.out" });
      if (HAS_GSAP) ScrollTrigger.refresh();
    }));
    markWide();
  })();

  // ---------- cómo comprar: la luz recorre el camino ----------
  (function road() {
    const track = $(".road-track"), steps = $$(".road-step", track);
    const set = (p) => {
      track.style.setProperty("--rp", p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("is-lit", p >= i / steps.length + 0.02 || p > 0.98));
    };
    if (HAS_GSAP && !REDUCED) ScrollTrigger.create({ trigger: track, start: "top 78%", end: "bottom 45%", scrub: 0.6, onUpdate: (s) => set(s.progress) });
    else set(1);
  })();

  // ---------- opiniones ----------
  (function reviews() {
    const text = $(".quote-text"), name = $(".quote-name"), dots = $(".quote-dots");
    let i = 0, timer;
    dots.innerHTML = D.reviews.map((_, k) => `<button type="button" aria-label="Opinión ${k + 1}"></button>`).join("");
    function go(n, anim = true) {
      i = (n + D.reviews.length) % D.reviews.length;
      const r = D.reviews[i];
      const apply = () => { text.textContent = "“" + r.text + "”"; name.textContent = r.name; };
      $$("button", dots).forEach((d, k) => d.classList.toggle("is-on", k === i));
      if (anim && HAS_GSAP && !REDUCED) {
        gsap.timeline().to([text, name], { opacity: 0, y: -12, duration: 0.25, onComplete: apply }).fromTo([text, name], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power3.out" });
      } else apply();
      clearInterval(timer); timer = setInterval(() => go(i + 1), 6500);
    }
    $$(".qbtn").forEach((b) => b.addEventListener("click", () => go(i + +b.dataset.q)));
    dots.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go($$("button", dots).indexOf(b)); });
    go(0, false);
  })();

  // ---------- preguntas: acordeón suave ----------
  $$(".faq-item").forEach((d) => {
    const s = $("summary", d), a = $(".faq-a", d);
    s.addEventListener("click", (e) => {
      if (!HAS_GSAP || REDUCED) return;
      e.preventDefault();
      if (d.open) gsap.to(a, { height: 0, duration: 0.35, ease: "power2.inOut", onComplete: () => { d.open = false; a.style.height = ""; } });
      else { d.open = true; gsap.fromTo(a, { height: 0 }, { height: "auto", duration: 0.45, ease: "power3.out" }); }
    });
  });

  // ---------- contacto: armá tu mensaje ----------
  (function builder() {
    const f = $(".builder"), out = $(".bubble-out");
    const msg = () => {
      const v = (n) => f.elements[n].value.trim();
      const car = [v("marca"), v("modelo"), v("anio")].filter(Boolean).join(" ");
      const needs = $$('input[name="need"]:checked', f).map((c) => c.value);
      return `Hola Pro CarLed${car ? `, tengo un ${car}` : ""}. Me interesa${needs.length ? ": " + needs.join(", ") : " cotizar luces LED"}. ¿Qué medida usa y cuánto cuesta?`;
    };
    const upd = () => (out.textContent = msg());
    f.addEventListener("input", upd); f.addEventListener("change", upd); upd();
    f.elements.anio.addEventListener("input", (e) => (e.target.value = e.target.value.replace(/\D/g, "")));
    f.addEventListener("submit", (e) => { e.preventDefault(); openWA(msg()); });
  })();

  // ---------- chat flotante ----------
  const chat = $(".chat"), body = $(".chat-body"), quick = $(".chat-quick"), teaser = $(".chat-teaser");
  let chatStarted = false, waitingCar = false, lastUserText = "";
  function showTeaser() {
    if (chat.dataset.open === "true") return;
    teaser.classList.add("is-on");
    setTimeout(() => teaser.classList.remove("is-on"), 9000);
  }
  teaser.addEventListener("click", () => toggleChat(true));
  $(".chat-fab").addEventListener("click", () => toggleChat(chat.dataset.open !== "true"));
  $(".chat-close").addEventListener("click", () => toggleChat(false));
  function toggleChat(open) {
    chat.dataset.open = String(open);
    teaser.classList.remove("is-on");
    if (open && !chatStarted) { chatStarted = true; bot(["Hola, somos Pro CarLed.", "¿En qué te ayudamos hoy?"], menuReplies); }
    if (open && FINE) setTimeout(() => $(".chat-input input").focus(), 350);
  }
  const scrollChat = () => (body.scrollTop = body.scrollHeight);
  function add(html, who) {
    const m = document.createElement("div");
    m.className = "msg msg--" + who; m.innerHTML = html; body.appendChild(m); scrollChat(); return m;
  }
  function bot(lines, replies) {
    quick.innerHTML = "";
    let delay = 0;
    lines.forEach((l, k) => {
      delay += k ? 700 : 350;
      setTimeout(() => {
        const typing = add("<i></i><i></i><i></i>", "bot msg--typing");
        setTimeout(() => { typing.remove(); add(l, "bot"); if (k === lines.length - 1 && replies) replies(); }, 650);
      }, delay);
    });
  }
  function setReplies(list) {
    quick.innerHTML = "";
    list.forEach(([label, fn]) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = label;
      b.addEventListener("click", () => { add(label, "me"); quick.innerHTML = ""; fn(); });
      quick.appendChild(b);
    });
  }
  const waLink = (msg, text = "Continuar en WhatsApp") => `<a href="${waUrl(msg)}" data-wa="${msg.replace(/"/g, "&quot;")}" target="_blank" rel="noopener">${text}</a>`;
  function menuReplies() {
    setReplies([
      ["¿Qué LED usa mi carro?", () => { waitingCar = true; lastUserText = ""; bot(["Contame marca, modelo y año. Por ejemplo: Toyota Hilux 2018."]); }],
      ["Precios", () => bot([`Los bombillos LED Premium están en <strong>${money(D.bulbPrice)}</strong> (antes ${money(D.bulbOld)}). Los proyectores van desde ${money(2000)}.`, `<a href="#catalogo" data-act="go">Ver el catálogo</a>`], menuReplies)],
      ["Envío y pago", () => bot(["El envío es gratis a todo Honduras y pagás cuando lo recibís.", "Además, todo tiene 1 año de garantía."], menuReplies)],
      ["Hablar con alguien", () => bot([`Claro. ${waLink("Hola Pro CarLed, quiero hablar con un asesor.", "Abrir WhatsApp")}`], menuReplies)],
    ]);
  }
  // detecta marca, modelo y año en lo que escribe la persona
  function findCar(text) {
    const t = text.toLowerCase();
    const y = +(t.match(/(19|20)\d{2}/) || [])[0];
    const rows = D.fitment.filter((f) => t.includes(f.modelo.toLowerCase().split(" ")[0].toLowerCase()));
    if (!rows.length) return null;
    const exact = rows.filter((f) => t.includes(f.modelo.toLowerCase()));
    const pool = exact.length ? exact : rows;
    const row = y ? pool.find((f) => y >= f.desde && y <= f.hasta) : null;
    return { row, y, model: pool[0] };
  }
  $(".chat-input").addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = $("input", e.target), text = inp.value.trim();
    if (!text) return;
    inp.value = "";
    add(text.replace(/</g, "&lt;"), "me");
    const hit = findCar(waitingCar && lastUserText ? lastUserText + " " + text : text) || findCar(text);
    lastUserText = text;
    if (hit && hit.row) {
      waitingCar = false;
      const r = hit.row, car = `${r.marca} ${r.modelo} ${hit.y}`;
      const parts = r.baja === r.alta ? `baja y alta <strong>${r.baja}</strong>` : `baja <strong>${r.baja}</strong> y alta <strong>${r.alta}</strong>`;
      bot([`Para tu ${car}: luz ${parts}${r.neblinero ? `, neblineros <strong>${r.neblinero}</strong>` : ""}.`, `El LED Premium ${r.baja} está en ${money(D.bulbPrice)}, con envío gratis. ${waLink(`Hola Pro CarLed, quiero LED Premium ${r.baja} para mi ${car}.`, "Pedirlo por WhatsApp")}`], menuReplies);
    } else if (hit && hit.model && !hit.y) {
      waitingCar = true;
      bot([`¿De qué año es tu ${hit.model.marca} ${hit.model.modelo}?`]);
    } else if (waitingCar || hit) {
      waitingCar = false;
      bot(["Ese no lo tengo en la lista rápida, pero te lo confirmamos enseguida.", waLink(`Hola Pro CarLed, ¿qué LED usa mi carro? ${text}`)], menuReplies);
    } else {
      bot(["Gracias por escribir. Te respondemos más rápido por WhatsApp:", waLink(`Hola Pro CarLed, ${text}`)], menuReplies);
    }
  });
  body.addEventListener("click", (e) => {
    const a = e.target.closest('a[data-act="go"]');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    toggleChat(false); scrollTo(a.getAttribute("href"));
  }, true);
  if (!HAS_GSAP) setTimeout(showTeaser, 6000);

  if (HAS_GSAP) addEventListener("load", () => ScrollTrigger.refresh());
})();
