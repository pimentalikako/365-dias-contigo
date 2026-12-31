/* ==========================================================================
   365 DIAS CONTIGO — Experiência Interativa & Motor Celeste
   --------------------------------------------------------------------------
   Todos os textos vêm de `config.js`. O áudio opcional vive em `audio.js`.
   ========================================================================== */

(function () {
  const C = window.CONFIG;
  if (!C) return;

  const STORAGE_KEY = "365_dias_contigo_state_v1";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CHAPTER_LABELS = [
    "Entrada",
    "Carta",
    "12 Razões",
    "Universo",
    "Jogo",
    "Sonhos",
    "Caixa Secreta",
    "365 Dias",
  ];

  /* ------------------------------------------------------------------------
     Estado local (persistido suavemente se o navegador permitir)
     ------------------------------------------------------------------------ */
  const defaultState = () => ({
    currentChapter: 0,
    maxUnlocked: 1,
    letterOpened: false,
    seenReasons: [],
    visitedStars: [],
    selectedDreams: [],
    openedEnvelopes: [],
    boxOpened: false,
    wish: "",
  });

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        currentChapter: 0, // A entrada cinematográfica apresenta-se sempre no arranque
        maxUnlocked: Math.max(1, Math.min(7, Number(parsed.maxUnlocked) || 1)),
        seenReasons: Array.isArray(parsed.seenReasons) ? parsed.seenReasons : [],
        visitedStars: Array.isArray(parsed.visitedStars) ? parsed.visitedStars : [],
        selectedDreams: Array.isArray(parsed.selectedDreams) ? parsed.selectedDreams : [],
        openedEnvelopes: Array.isArray(parsed.openedEnvelopes) ? parsed.openedEnvelopes : [],
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      const toStore = {
        maxUnlocked: state.maxUnlocked,
        letterOpened: state.letterOpened,
        seenReasons: state.seenReasons,
        visitedStars: state.visitedStars,
        selectedDreams: state.selectedDreams,
        openedEnvelopes: state.openedEnvelopes,
        boxOpened: state.boxOpened,
        wish: state.wish,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch {
      /* Ignora silenciosamente se storage estiver bloqueado */
    }
  }

  const state = loadState();
  let skyController = null;
  let toastTimer = null;
  let activeStarIndex = 0;
  let countdownTimer = null;

  /* ------------------------------------------------------------------------
     Ícones SVG minimalistas (linhas finas e elegantes)
     ------------------------------------------------------------------------ */
  const REASON_ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    chat: '<path d="M20.5 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.4-4.7A7.5 7.5 0 1 1 20.5 11.5Z"/><path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01"/>',
    feather: '<path d="M20.2 3.8a5.4 5.4 0 0 0-7.6 0L5 11.4V19h7.6l7.6-7.6a5.4 5.4 0 0 0 0-7.6Z"/><path d="M16 8 4 20M17.5 15H9"/>',
    pearl: '<circle cx="12" cy="12" r="7.5"/><path d="M9.2 9.4a3.5 3.5 0 0 1 3.8-1.2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/>',
    spark: '<path d="M12 2.8 14.3 9.7 21.2 12l-6.9 2.3L12 21.2l-2.3-6.9L2.8 12l6.9-2.3Z"/>',
    star: '<path d="m12 3 2.5 5.4 5.9.7-4.3 4.1 1.1 5.9-5.2-2.9-5.2 2.9 1.1-5.9L3.6 9.1l5.9-.7Z"/>',
    wave: '<path d="M3 10c2.2-2.6 4.6-2.6 6.8 0s4.6 2.6 6.8 0 2.9-1.5 4.4-1.5"/><path d="M3 15.5c2.2-2.6 4.6-2.6 6.8 0s4.6 2.6 6.8 0 2.9-1.5 4.4-1.5"/>',
    bloom: '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C10 6.5 10.2 3.5 12 3.5s2 3 0 6.3ZM14.2 12c3.3-2 6.3-1.8 6.3 0s-3 2-6.3 0ZM12 14.2c2 3.3 1.8 6.3 0 6.3s-2-3 0-6.3ZM9.8 12c-3.3 2-6.3 1.8-6.3 0s3-2 6.3 0Z"/>',
    horizon: '<path d="M3 16h18M6.5 19.5h11M12 6v2M6.2 8.4l1.4 1.4M17.8 8.4l-1.4 1.4"/><path d="M7 16a5 5 0 0 1 10 0"/>',
    moon: '<path d="M15.8 3.5a8.5 8.5 0 1 0 4.7 15.1 7 7 0 1 1-4.7-15.1Z"/>',
    heart: '<path d="M12 20.3c-.9-.8-8-6.4-8-11.2 0-2.8 2.1-4.9 4.7-4.9 1.6 0 2.8.8 3.3 2 .5-1.2 1.7-2 3.3-2 2.6 0 4.7 2.1 4.7 4.9 0 4.8-7.1 10.4-8 11.2Z"/>',
  };

  const DREAM_ICONS = {
    sunset: '<path d="M3 16.5h18M5.5 20h13M12 4.5v2.5M6.3 7.3l1.8 1.8M17.7 7.3l-1.8 1.8"/><path d="M7.5 16.5a4.5 4.5 0 0 1 9 0"/>',
    walk: '<path d="M4 18c2.6-3.8 5.2-5.7 8-5.7s5.4-1.9 8-5.7"/><circle cx="7" cy="9" r="2"/><circle cx="17" cy="17" r="2"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7.5 5v14M16.5 5v14M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21"/>',
    laugh: '<circle cx="12" cy="12" r="9"/><path d="M8.5 13.5a3.8 3.8 0 0 0 7 0Z"/><path d="M8.5 9.8c.5-.6 1.3-.6 1.8 0M13.7 9.8c.5-.6 1.3-.6 1.8 0"/>',
    call: '<path d="M6.6 3.8 9.8 7l-1.9 2.2a12.5 12.5 0 0 0 6.9 6.9l2.2-1.9 3.2 3.2-1.8 2.1c-.9 1-2.4 1.3-3.7.8A16.7 16.7 0 0 1 3.7 9.3c-.5-1.3-.2-2.8.8-3.7Z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/>',
    camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.6-2h4.8L16 6h1.5A2.5 2.5 0 0 1 20 8.5v8.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17Z"/><circle cx="12" cy="12.5" r="3.2"/>',
    hug: '<path d="M12 20.3c-.9-.8-8-6.4-8-11.2 0-2.8 2.1-4.9 4.7-4.9 1.6 0 2.8.8 3.3 2 .5-1.2 1.7-2 3.3-2 2.6 0 4.7 2.1 4.7 4.9 0 4.8-7.1 10.4-8 11.2Z"/>',
  };

  /* ------------------------------------------------------------------------
     Utilitários de UI (texto seguro, sparkles delicados, toast)
     ------------------------------------------------------------------------ */
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }

  function sparkleBurst(x, y, count = 14, wide = false) {
    if (prefersReducedMotion) return;
    const layer = document.getElementById("sparkle-layer");
    if (!layer) return;

    const palette = ["#fff8ed", "#f3cdd5", "#e7c998", "#d7c7ec", "#f9e3dc"];
    const glyphs = ["✦", "✧", "•", "·"];

    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "spark-dot";
      p.textContent = glyphs[i % glyphs.length];

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = (wide ? 56 : 30) + Math.random() * (wide ? 120 : 66);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - (wide ? 30 : 12);
      const size = 9 + Math.random() * (wide ? 10 : 6);
      const dur = 0.78 + Math.random() * 0.6;

      p.style.setProperty("--x", `${x}px`);
      p.style.setProperty("--y", `${y}px`);
      p.style.setProperty("--dx", `${dx}px`);
      p.style.setProperty("--dy", `${dy}px`);
      p.style.setProperty("--s", `${size}px`);
      p.style.setProperty("--d", `${dur}s`);
      p.style.setProperty("--c", palette[Math.floor(Math.random() * palette.length)]);
      p.style.setProperty("--r", `${-40 + Math.random() * 80}deg`);
      p.style.setProperty("--sc", `${0.7 + Math.random() * 0.65}`);

      layer.appendChild(p);
      window.setTimeout(() => p.remove(), (dur + 0.15) * 1000);
    }
  }

  function sparkleFromEl(el, count = 14, wide = false) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, count, wide);
  }

  function showToast(msg, duration = 3200) {
    const toast = document.getElementById("whisper-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, duration);
  }

  /* ------------------------------------------------------------------------
     Motor do céu noturno em Canvas (estrelas, poeira luminosa, estrelas cadentes
     e faíscas douradas de Ano Novo)
     ------------------------------------------------------------------------ */
  function initSkyCanvas() {
    const canvas = document.getElementById("sky-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let motes = [];
    let shootingStars = [];
    let fireworks = [];
    let pointerX = 0;
    let pointerY = 0;
    let rafId = null;
    let lastTime = performance.now();
    let nextShootIn = 5.5;

    const starColors = [
      [255, 249, 240],
      [245, 214, 222],
      [226, 214, 246],
      [243, 218, 176],
    ];

    function populate() {
      const count = width < 680 ? 72 : 128;
      stars = Array.from({ length: count }, () => {
        const col = starColors[Math.floor(Math.random() * starColors.length)];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.55 + Math.random() * 1.45,
          baseAlpha: 0.28 + Math.random() * 0.62,
          twinkleSpeed: 0.4 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          depth: 0.3 + Math.random() * 0.9,
          color: col,
        };
      });

      const moteCount = width < 680 ? 14 : 26;
      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 8,
        vy: -(5 + Math.random() * 11),
        alpha: 0.08 + Math.random() * 0.22,
        color: Math.random() > 0.45 ? "243, 205, 213" : "231, 201, 152",
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populate();
    }

    function spawnShootingStar() {
      const startX = width * (0.18 + Math.random() * 0.68);
      const startY = height * (0.04 + Math.random() * 0.32);
      const speed = 340 + Math.random() * 180;
      const angle = (Math.PI * 0.72) + (Math.random() - 0.5) * 0.22;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.55,
        life: 0,
        maxLife: 0.85 + Math.random() * 0.45,
        len: 85 + Math.random() * 65,
      });
    }

    function spawnCelebrationBurst(cx, cy, count = 28) {
      if (prefersReducedMotion) return;
      const colors = [
        [248, 224, 178],
        [243, 205, 213],
        [255, 249, 240],
        [215, 199, 236],
      ];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 42 + Math.random() * 98;
        fireworks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          gravity: 38,
          life: 0,
          maxLife: 1.5 + Math.random() * 0.8,
          r: 1.1 + Math.random() * 1.9,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    function render(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Estrelas com cintilação serena e parallax muito suave
      const t = now / 1000;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const px = s.x + pointerX * 14 * s.depth;
        const py = s.y + pointerY * 10 * s.depth;
        const twinkle = prefersReducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.r > 1.55) {
          ctx.beginPath();
          ctx.arc(px, py, s.r * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Poeira luminosa suave a subir
      if (!prefersReducedMotion) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;

          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${m.color}, ${m.alpha})`;
          ctx.fill();
        }

        // Estrelas cadentes discretas
        nextShootIn -= dt;
        if (nextShootIn <= 0 && !document.hidden) {
          spawnShootingStar();
          nextShootIn = 7.5 + Math.random() * 8;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.life += dt;
          st.x += st.vx * dt;
          st.y += st.vy * dt;

          const progress = st.life / st.maxLife;
          if (progress >= 1) {
            shootingStars.splice(i, 1);
            continue;
          }

          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(st.vx, st.vy);
          const tx = st.x - (st.vx / mag) * st.len;
          const ty = st.y - (st.vy / mag) * st.len;

          const grad = ctx.createLinearGradient(st.x, st.y, tx, ty);
          grad.addColorStop(0, `rgba(255, 246, 232, ${(0.85 * fade).toFixed(3)})`);
          grad.addColorStop(0.4, `rgba(243, 205, 213, ${(0.35 * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 246, 232, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }

        // Brilhos suaves de celebração / desejos
        for (let i = fireworks.length - 1; i >= 0; i--) {
          const fw = fireworks[i];
          fw.life += dt;
          fw.vy += fw.gravity * dt;
          fw.vx *= 0.985;
          fw.x += fw.vx * dt;
          fw.y += fw.vy * dt;

          const p = fw.life / fw.maxLife;
          if (p >= 1) {
            fireworks.splice(i, 1);
            continue;
          }
          const alpha = (1 - p) * 0.92;
          ctx.beginPath();
          ctx.arc(fw.x, fw.y, fw.r * (1 - p * 0.35), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${fw.color[0]}, ${fw.color[1]}, ${fw.color[2]}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "pointermove",
      (e) => {
        if (width && height) {
          pointerX = (e.clientX / width - 0.5) * 2;
          pointerY = (e.clientY / height - 0.5) * 2;
        }
      },
      { passive: true }
    );

    resize();
    rafId = window.requestAnimationFrame(render);

    return {
      burstCelebration() {
        spawnCelebrationBurst(width * 0.28, height * 0.32, 26);
        window.setTimeout(() => spawnCelebrationBurst(width * 0.72, height * 0.28, 28), 320);
        window.setTimeout(() => spawnCelebrationBurst(width * 0.5, height * 0.22, 32), 680);
      },
      burstWish() {
        spawnCelebrationBurst(width * 0.5, height * 0.3, 34);
      },
      destroy() {
        if (rafId) window.cancelAnimationFrame(rafId);
      },
    };
  }

  /* ------------------------------------------------------------------------
     Preencher textos a partir de config.js
     ------------------------------------------------------------------------ */
  function hydrateCopy() {
    document.title = `${C.identidade.tituloSite} ♡`;
    setText("brand-text", C.identidade.tituloSite);
    setText("entry-new-year", String(C.identidade.anoNovo));

    const eyebrowSpan = document.querySelector("#entry-eyebrow span:last-child");
    if (eyebrowSpan) eyebrowSpan.textContent = C.entrada.etiqueta;
    setText("entry-title", C.entrada.mensagemCentral);
    setText("entry-sub", C.entrada.subMensagem);
    setText("enter-btn-label", C.entrada.botaoPrincipal);
    const hintSpan = document.querySelector("#entry-sound-hint span");
    if (hintSpan) hintSpan.textContent = C.entrada.avisoSom;
    setText("enter-silent", C.entrada.botaoSemSom);

    // Prólogo & Carta
    setText("prologue-name", C.identidade.tituloSite);
    setText("prologue-quote", C.identidade.frasePrincipal);
    setText("prologue-sub", C.identidade.fraseSecundaria);
    setText("letter-tag", C.carta.etiqueta);
    setText("letter-chapter-title", C.carta.titulo);
    setText("envelope-hint", C.carta.dicaEnvelope);
    setText("letter-date", C.carta.data);
    setText("letter-greeting", C.carta.destinatario);
    setText("letter-closing", C.carta.despedida);
    setText("letter-signature", C.identidade.meuNome);
    setText("letter-next-label", C.carta.textoContinuar);

    // 12 Razões
    setText("reasons-tag", C.razoes.etiqueta);
    setText("reasons-title", C.razoes.titulo);
    setText("reasons-subtitle", C.razoes.subtitulo);
    setText("reasons-next-label", C.razoes.textoContinuar);

    // Universo
    setText("universe-tag", C.universo.etiqueta);
    setText("universe-title", C.universo.titulo);
    setText("universe-subtitle", C.universo.subtitulo);
    setText("universe-next-label", C.universo.textoContinuar);

    // Jogo
    setText("quiz-tag", C.jogo.etiqueta);
    setText("quiz-title", C.jogo.titulo);
    setText("quiz-subtitle", C.jogo.subtitulo);
    setText("quiz-final-quote", C.jogo.mensagemFinal);
    setText("quiz-final-sub", C.jogo.subMensagemFinal);
    setText("quiz-continue-label", C.jogo.textoContinuar);

    // Sonhos
    setText("dreams-tag", C.sonhos.etiqueta);
    setText("dreams-title", C.sonhos.titulo);
    setText("dreams-subtitle", C.sonhos.subtitulo);
    setText("dreams-next-label", C.sonhos.textoContinuar);

    // Caixa secreta
    setText("box-tag", C.caixaSecreta.etiqueta);
    setText("box-title", C.caixaSecreta.titulo);
    setText("box-subtitle", C.caixaSecreta.subtitulo);
    setText("box-next-label", C.caixaSecreta.textoContinuar);

    // Segredo escondido
    setText("secret-modal-title", C.segredoEscondido.titulo);
    setText("secret-modal-body", C.segredoEscondido.mensagem);
    setText("secret-modal-foot", C.segredoEscondido.rodape);

    // Final
    setText("finale-tag", C.final.etiqueta);
    setText("finale-title", C.final.titulo);
    setText("finale-message", C.final.mensagem);
    setText("wish-label", C.final.etiquetaDesejo);
    const wishInput = document.getElementById("wish-input");
    if (wishInput) wishInput.placeholder = C.final.placeholderDesejo;
    setText("wish-btn-label", C.final.botaoDesejo);
    setText("finale-sign-line", C.final.assinatura);
    setText("finale-author", C.identidade.meuNome);
  }

  /* ------------------------------------------------------------------------
     Trilho progressivo & navegação entre capítulos
     ------------------------------------------------------------------------ */
  function buildChapterRail() {
    const rail = document.getElementById("chapter-rail");
    if (!rail) return;
    rail.innerHTML = "";

    for (let i = 1; i <= 7; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rail-dot";
      btn.dataset.target = String(i);
      btn.setAttribute("aria-label", `Capítulo ${i}: ${CHAPTER_LABELS[i]}`);
      btn.title = CHAPTER_LABELS[i];
      btn.addEventListener("click", () => {
        if (i <= state.maxUnlocked) goToChapter(i);
      });
      rail.appendChild(btn);
    }
    updateRailUI();
  }

  function updateRailUI() {
    document.querySelectorAll(".rail-dot").forEach((btn) => {
      const num = Number(btn.dataset.target);
      const unlocked = num <= state.maxUnlocked;
      btn.disabled = !unlocked;
      btn.classList.toggle("is-unlocked", unlocked);
      btn.classList.toggle("is-current", num === state.currentChapter);
      btn.setAttribute("aria-current", num === state.currentChapter ? "step" : "false");
    });

    const whisper = document.getElementById("progress-whisper");
    if (whisper) {
      whisper.textContent = `${Math.max(1, state.currentChapter)} / 7`;
    }
  }

  function goToChapter(targetNum, withFlash = false) {
    const currentEl = document.getElementById(`chapter-${state.currentChapter}`);
    const nextEl = document.getElementById(`chapter-${targetNum}`);
    if (!nextEl || (targetNum === state.currentChapter && !nextEl.hidden)) return;

    if (targetNum > state.maxUnlocked) {
      state.maxUnlocked = targetNum;
      saveState();
    }

    const performSwap = () => {
      if (currentEl) {
        currentEl.classList.remove("is-active", "is-leaving");
        currentEl.hidden = true;
      }
      state.currentChapter = targetNum;
      document.body.classList.toggle("is-intro", targetNum === 0);
      const header = document.getElementById("site-header");
      if (header) header.setAttribute("aria-hidden", targetNum === 0 ? "true" : "false");

      nextEl.hidden = false;
      window.scrollTo({ top: 0, behavior: "auto" });
      void nextEl.offsetWidth;
      nextEl.classList.add("is-active");
      updateRailUI();

      if (targetNum === 7) {
        updateJourneySummary();
        updateCountdown();
        if (skyController) skyController.burstCelebration();
      }
    };

    if (withFlash && !prefersReducedMotion) {
      const veil = document.getElementById("transition-veil");
      if (veil) veil.classList.add("is-flashing");
      window.setTimeout(() => {
        performSwap();
        window.setTimeout(() => {
          if (veil) veil.classList.remove("is-flashing");
        }, 120);
      }, 480);
    } else if (currentEl && !prefersReducedMotion) {
      currentEl.classList.add("is-leaving");
      window.setTimeout(performSwap, 340);
    } else {
      performSwap();
    }
  }

  /* ------------------------------------------------------------------------
     Áudio opcional (toggle no cabeçalho + botões da entrada)
     ------------------------------------------------------------------------ */
  function initAudioControls() {
    const toggleBtn = document.getElementById("sound-toggle");
    const syncBtn = (playing) => {
      if (!toggleBtn) return;
      toggleBtn.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
    };

    window.addEventListener("ambient-sound-change", (e) => {
      syncBtn(Boolean(e.detail?.playing));
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        window.ambientSound?.toggle();
      });
    }

    const enterWithSound = document.getElementById("enter-with-sound");
    if (enterWithSound) {
      enterWithSound.addEventListener("click", () => {
        sparkleFromEl(enterWithSound, 22, true);
        window.ambientSound?.start();
        window.ambientSound?.chime("soft");
        goToChapter(1, true);
      });
    }

    const enterSilent = document.getElementById("enter-silent");
    if (enterSilent) {
      enterSilent.addEventListener("click", () => {
        sparkleFromEl(enterSilent, 12, false);
        goToChapter(1, true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 1 — Envelope realista & Carta com escrita gradual
     ------------------------------------------------------------------------ */
  function initLetterChapter() {
    const stage = document.getElementById("letter-stage");
    const envBtn = document.getElementById("envelope-btn");
    const paper = document.getElementById("letter-paper");
    const body = document.getElementById("letter-body");
    const footer = document.getElementById("letter-footer");
    const revealAllBtn = document.getElementById("letter-reveal-all");
    const refoldBtn = document.getElementById("letter-refold");
    const nextBar = document.getElementById("next-from-1");
    const hint = document.getElementById("envelope-hint");

    if (!stage || !envBtn || !paper || !body || !footer) return;

    let typeTimer = null;
    let isTyping = false;

    const clearTypeTimer = () => {
      if (typeTimer) {
        window.clearTimeout(typeTimer);
        typeTimer = null;
      }
      isTyping = false;
    };

    const finishLetterInstant = () => {
      clearTypeTimer();
      body.innerHTML = "";
      C.carta.paragrafos.forEach((txt) => {
        const p = document.createElement("p");
        p.textContent = txt;
        body.appendChild(p);
      });
      footer.classList.add("is-visible");
      if (revealAllBtn) revealAllBtn.hidden = true;
      if (refoldBtn) refoldBtn.hidden = false;
      if (nextBar) nextBar.hidden = false;
      if (hint) hint.textContent = "Lê devagarinho, sempre que quiseres";
    };

    const typeLetter = () => {
      clearTypeTimer();
      body.innerHTML = "";
      footer.classList.remove("is-visible");
      if (revealAllBtn) revealAllBtn.hidden = false;
      if (refoldBtn) refoldBtn.hidden = true;

      if (prefersReducedMotion) {
        finishLetterInstant();
        return;
      }

      isTyping = true;
      const paragraphs = C.carta.paragrafos;
      let pIdx = 0;
      let charIdx = 0;
      let currentP = null;

      const step = () => {
        if (!isTyping) return;

        if (pIdx >= paragraphs.length) {
          if (currentP) currentP.classList.remove("is-typing");
          footer.classList.add("is-visible");
          if (revealAllBtn) revealAllBtn.hidden = true;
          if (refoldBtn) refoldBtn.hidden = false;
          if (nextBar) nextBar.hidden = false;
          if (hint) hint.textContent = "Lê devagarinho, sempre que quiseres";
          isTyping = false;
          return;
        }

        const text = paragraphs[pIdx];
        if (!currentP) {
          currentP = document.createElement("p");
          currentP.className = "is-typing";
          body.appendChild(currentP);
        }

        if (charIdx < text.length) {
          const ch = text.charAt(charIdx);
          currentP.textContent += ch;
          charIdx += 1;

          let delay = 21;
          if (ch === "." || ch === "!" || ch === "?" || ch === "…") delay = 210;
          else if (ch === "," || ch === "—") delay = 95;
          typeTimer = window.setTimeout(step, delay);
        } else {
          currentP.classList.remove("is-typing");
          currentP = null;
          pIdx += 1;
          charIdx = 0;
          typeTimer = window.setTimeout(step, 260);
        }
      };

      typeTimer = window.setTimeout(step, 350);
    };

    const openEnvelope = () => {
      if (stage.dataset.state !== "closed") return;
      sparkleFromEl(envBtn, 22, true);
      window.ambientSound?.chime("envelope");
      stage.dataset.state = "opening";
      envBtn.setAttribute("aria-expanded", "true");
      state.letterOpened = true;
      saveState();

      window.setTimeout(() => {
        stage.dataset.state = "open";
        paper.setAttribute("aria-hidden", "false");
        typeLetter();
      }, 620);
    };

    const closeEnvelope = () => {
      clearTypeTimer();
      stage.dataset.state = "closed";
      envBtn.setAttribute("aria-expanded", "false");
      paper.setAttribute("aria-hidden", "true");
      if (hint) hint.textContent = C.carta.dicaEnvelope;
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    envBtn.addEventListener("click", openEnvelope);
    if (revealAllBtn) revealAllBtn.addEventListener("click", finishLetterInstant);
    if (refoldBtn) refoldBtn.addEventListener("click", closeEnvelope);

    if (state.letterOpened && nextBar) {
      nextBar.hidden = false;
    }
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 2 — 12 Razões com animações variadas e coerentes
     ------------------------------------------------------------------------ */
  function initReasonsChapter() {
    const grid = document.getElementById("reasons-grid");
    const countEl = document.getElementById("reasons-count");
    const fillEl = document.getElementById("reasons-progress-fill");
    const completeMsg = document.getElementById("reasons-complete-msg");
    if (!grid) return;

    const anims = ["flip-y", "flip-x", "tilt-y", "unfold"];
    const total = C.razoes.itens.length;

    const updateProgress = () => {
      const seenCount = state.seenReasons.length;
      if (countEl) countEl.textContent = `${seenCount} de ${total} descobertas`;
      if (fillEl) fillEl.style.width = `${Math.round((seenCount / total) * 100)}%`;
      if (completeMsg) {
        if (seenCount >= total) {
          completeMsg.textContent = C.razoes.mensagemCompleta;
          completeMsg.hidden = false;
        } else {
          completeMsg.hidden = true;
        }
      }
    };

    grid.innerHTML = "";
    C.razoes.itens.forEach((item, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reason-card";
      btn.dataset.anim = anims[idx % anims.length];
      btn.dataset.tone = item.tom || "blush";
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", `Razão ${num}: tocar para revelar`);

      if (state.seenReasons.includes(idx)) btn.classList.add("is-seen");

      const svgPath = REASON_ICONS[item.simbolo] || REASON_ICONS.spark;
      btn.innerHTML = `
        <span class="reason-inner">
          <span class="reason-face reason-front">
            <span class="reason-num">${num}</span>
            <svg class="reason-glyph" viewBox="0 0 24 24" aria-hidden="true">${svgPath}</svg>
            <span class="reason-tap">abrir</span>
          </span>
          <span class="reason-face reason-back">
            <span class="reason-back-top">
              <span>${num}</span>
              <span aria-hidden="true">♡</span>
            </span>
            <span class="reason-phrase">${item.frase}</span>
            <span class="reason-note">${item.nota || ""}</span>
          </span>
        </span>
      `;

      btn.addEventListener("click", () => {
        const opening = !btn.classList.contains("is-open");
        btn.classList.toggle("is-open", opening);
        btn.setAttribute("aria-pressed", String(opening));

        if (opening) {
          sparkleFromEl(btn, 9, false);
          window.ambientSound?.chime("card");
          if (!state.seenReasons.includes(idx)) {
            state.seenReasons.push(idx);
            btn.classList.add("is-seen");
            saveState();
            updateProgress();
            if (state.seenReasons.length === total) {
              showToast("Descobriste as 12 razões ✨");
              window.ambientSound?.chime("secret");
            }
          }
        }
      });

      grid.appendChild(btn);
    });

    updateProgress();
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 3 — O Nosso Universo (Constelações e modal de estrelas)
     ------------------------------------------------------------------------ */
  function initUniverseChapter() {
    const linesSvg = document.getElementById("constellation-lines");
    const starsWrap = document.getElementById("constellation-stars");
    const counter = document.getElementById("stars-counter");
    const hint = document.getElementById("stars-hint");
    if (!linesSvg || !starsWrap) return;

    const estrelas = C.universo.estrelas;
    const total = estrelas.length;
    const lineEls = [];

    const updateCounter = () => {
      const n = state.visitedStars.length;
      if (counter) counter.textContent = `${n} de ${total} estrelas iluminadas`;
      if (hint) {
        if (n >= total) {
          hint.textContent = "o nosso céu está todo aceso ✨";
        } else if (n >= total - 1 && !state.visitedStars.includes(total - 1)) {
          hint.textContent = C.universo.dicaFinal;
        } else if (n > 0) {
          hint.textContent = "continua a explorar as constelações";
        } else {
          hint.textContent = "começa por qualquer estrela";
        }
      }
    };

    const refreshLines = () => {
      lineEls.forEach(({ line, from, to }) => {
        const lit = state.visitedStars.includes(from) || state.visitedStars.includes(to);
        line.classList.toggle("is-lit", lit);
      });
    };

    // Linhas subtis entre estrelas
    linesSvg.innerHTML = "";
    const drawn = new Set();
    estrelas.forEach((star, i) => {
      (star.conexoes || []).forEach((targetIdx) => {
        const key = i < targetIdx ? `${i}-${targetIdx}` : `${targetIdx}-${i}`;
        if (drawn.has(key) || !estrelas[targetIdx]) return;
        drawn.add(key);

        const target = estrelas[targetIdx];
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", String(star.x));
        line.setAttribute("y1", String(star.y));
        line.setAttribute("x2", String(target.x));
        line.setAttribute("y2", String(target.y));
        line.setAttribute("class", "c-line");
        linesSvg.appendChild(line);
        lineEls.push({ line, from: i, to: targetIdx });
      });
    });

    const openStarModal = (index) => {
      activeStarIndex = (index + total) % total;
      const star = estrelas[activeStarIndex];
      setText("star-modal-type", star.tipo);
      setText("star-modal-title", star.titulo);
      setText("star-modal-body", star.mensagem);
      setText("star-modal-index", `${activeStarIndex + 1} / ${total}`);

      if (!state.visitedStars.includes(activeStarIndex)) {
        state.visitedStars.push(activeStarIndex);
        saveState();
        const node = starsWrap.querySelector(`[data-star-idx="${activeStarIndex}"]`);
        if (node) node.classList.add("is-visited");
        refreshLines();
        updateCounter();
      }

      window.ambientSound?.chime(star.secreta ? "secret" : "star");
      openModal("star-modal");
    };

    // Nós interativos das estrelas
    starsWrap.innerHTML = "";
    estrelas.forEach((star, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "star-node";
      btn.dataset.starIdx = String(i);
      btn.dataset.glow = star.brilho || "soft";
      btn.style.setProperty("--x", `${star.x}%`);
      btn.style.setProperty("--y", `${star.y}%`);
      btn.style.setProperty("--scale", String(star.tamanho || 1));
      btn.style.setProperty("--tw", `${3.2 + (i % 4) * 0.75}s`);
      btn.setAttribute("aria-label", `${star.tipo}: ${star.titulo}`);
      if (state.visitedStars.includes(i)) btn.classList.add("is-visited");

      btn.innerHTML = `
        <span class="star-core" aria-hidden="true"></span>
        <span class="star-label">${star.secreta ? "✦ " : ""}${star.titulo}</span>
      `;

      btn.addEventListener("click", () => {
        sparkleFromEl(btn, star.secreta ? 22 : 12, Boolean(star.secreta));
        openStarModal(i);
      });

      starsWrap.appendChild(btn);
    });

    const prevBtn = document.getElementById("star-prev-btn");
    const nextBtn = document.getElementById("star-next-btn");
    if (prevBtn) prevBtn.addEventListener("click", () => openStarModal(activeStarIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => openStarModal(activeStarIndex + 1));

    refreshLines();
    updateCounter();
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 4 — Pequeno jogo: "Quanto me conheces?"
     ------------------------------------------------------------------------ */
  function initQuizChapter() {
    const area = document.getElementById("quiz-card-area");
    const stepLabel = document.getElementById("quiz-step-label");
    const dotsWrap = document.getElementById("quiz-dots");
    const qEl = document.getElementById("quiz-question");
    const optWrap = document.getElementById("quiz-options");
    const reactionBox = document.getElementById("quiz-reaction");
    const reactionBadge = document.getElementById("reaction-badge");
    const reactionText = document.getElementById("reaction-text");
    const nextBtn = document.getElementById("quiz-next-btn");
    const completeBox = document.getElementById("quiz-complete");
    const restartBtn = document.getElementById("quiz-restart-btn");

    if (!area || !qEl || !optWrap || !reactionBox || !completeBox) return;

    const perguntas = C.jogo.perguntas;
    let current = 0;

    const renderDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      perguntas.forEach((_, i) => {
        const d = document.createElement("span");
        d.className = "q-dot";
        if (i < current) d.classList.add("is-done");
        else if (i === current && area.hidden === false) d.classList.add("is-now");
        dotsWrap.appendChild(d);
      });
    };

    const renderQuestion = () => {
      const q = perguntas[current];
      if (!q) return;

      area.hidden = false;
      completeBox.hidden = true;
      reactionBox.hidden = true;
      if (stepLabel) stepLabel.textContent = `Pergunta ${current + 1} de ${perguntas.length}`;
      renderDots();

      qEl.textContent = q.pergunta;
      optWrap.innerHTML = "";

      q.opcoes.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.innerHTML = `<span>${opt.texto}</span><span aria-hidden="true">→</span>`;

        btn.addEventListener("click", () => {
          const all = optWrap.querySelectorAll(".quiz-option");
          all.forEach((o) => {
            o.disabled = true;
            o.classList.add(o === btn ? "is-picked" : "is-dimmed");
          });

          sparkleFromEl(btn, opt.melhor ? 16 : 10, false);
          window.ambientSound?.chime(opt.melhor ? "star" : "quiz");

          if (reactionBadge) reactionBadge.textContent = opt.etiqueta || "♡";
          if (reactionText) reactionText.textContent = opt.reacao || "";
          if (nextBtn) {
            const labelSpan = nextBtn.querySelector("span");
            if (labelSpan) {
              labelSpan.textContent =
                current === perguntas.length - 1 ? "Ver a mensagem final" : "Próxima pergunta";
            }
          }
          reactionBox.hidden = false;
        });

        optWrap.appendChild(btn);
      });
    };

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (current < perguntas.length - 1) {
          area.classList.add("is-swapping");
          window.setTimeout(() => {
            current += 1;
            renderQuestion();
            area.classList.remove("is-swapping");
          }, 260);
        } else {
          area.hidden = true;
          completeBox.hidden = false;
          if (stepLabel) stepLabel.textContent = "Concluído ♡";
          renderDots();
          window.ambientSound?.chime("secret");
          sparkleFromEl(completeBox, 20, true);
        }
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        current = 0;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 5 — A Nossa Lista de Sonhos
     ------------------------------------------------------------------------ */
  function initDreamsChapter() {
    const grid = document.getElementById("dreams-grid");
    const status = document.getElementById("dreams-status");
    if (!grid) return;

    const updateStatus = () => {
      if (!status) return;
      const n = state.selectedDreams.length;
      if (n === 0) {
        status.textContent = "Toca nos momentos que também te fariam sorrir ♡";
      } else if (n === 1) {
        status.textContent = "Já guardaste 1 momento que gostavas de viver comigo ♡";
      } else if (n === C.sonhos.itens.length) {
        status.textContent = "Escolheste todos! Quem sabe começamos já a riscar a lista devagarinho ✨";
      } else {
        status.textContent = `Já guardaste ${n} momentos que nos imaginas a viver juntos ♡`;
      }
    };

    grid.innerHTML = "";
    C.sonhos.itens.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "dream-item";
      const isSelected = state.selectedDreams.includes(idx);
      if (isSelected) card.classList.add("is-selected");

      const svgPath = DREAM_ICONS[item.icone] || DREAM_ICONS.sunset;
      card.innerHTML = `
        <button type="button" class="dream-btn" aria-expanded="${String(isSelected)}">
          <span class="dream-icon-wrap" aria-hidden="true">
            <svg class="dream-icon" viewBox="0 0 24 24">${svgPath}</svg>
          </span>
          <span class="dream-label">${item.titulo}</span>
          <span class="dream-check" aria-hidden="true">✦</span>
        </button>
        <div class="dream-msg-wrap">
          <div class="dream-msg-inner">
            <p class="dream-msg">${item.mensagem}</p>
          </div>
        </div>
      `;

      const btn = card.querySelector(".dream-btn");
      btn.addEventListener("click", () => {
        const nowSelected = !card.classList.contains("is-selected");
        card.classList.toggle("is-selected", nowSelected);
        btn.setAttribute("aria-expanded", String(nowSelected));

        if (nowSelected) {
          if (!state.selectedDreams.includes(idx)) state.selectedDreams.push(idx);
          sparkleFromEl(btn, 10, false);
          window.ambientSound?.chime("soft");
        } else {
          state.selectedDreams = state.selectedDreams.filter((i) => i !== idx);
        }
        saveState();
        updateStatus();
      });

      grid.appendChild(card);
    });

    updateStatus();
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 6 — Caixa de Mensagens Secretas
     ------------------------------------------------------------------------ */
  function initSecretBoxChapter() {
    const box = document.getElementById("keepsake-box");
    const lidBtn = document.getElementById("box-lid-btn");
    const grid = document.getElementById("envelopes-grid");
    const status = document.getElementById("box-status");
    const modalBody = document.getElementById("env-modal-body");

    if (!box || !lidBtn || !grid) return;

    const total = C.caixaSecreta.envelopes.length;
    const tilts = [-1.4, 0.9, -0.7, 1.1, -1.0, 0.8];

    const updateStatus = () => {
      if (!status) return;
      const n = state.openedEnvelopes.length;
      if (n === 0) status.textContent = "Escolhe um envelope para começar.";
      else if (n === total) status.textContent = "Já abriste todos os envelopes — mas podes reler quando precisares ♡";
      else status.textContent = `${n} de ${total} mensagens abertas nesta caixa.`;
    };

    const openBox = () => {
      box.dataset.open = "true";
      lidBtn.setAttribute("aria-expanded", "true");
      if (!state.boxOpened) {
        state.boxOpened = true;
        saveState();
        sparkleFromEl(lidBtn, 20, true);
        window.ambientSound?.chime("envelope");
      }
    };

    if (state.boxOpened) {
      box.dataset.open = "true";
      lidBtn.setAttribute("aria-expanded", "true");
    }

    lidBtn.addEventListener("click", openBox);

    grid.innerHTML = "";
    C.caixaSecreta.envelopes.forEach((env, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-env";
      btn.dataset.color = env.cor || "ivory";
      btn.style.setProperty("--env-tilt", `${tilts[idx % tilts.length]}deg`);
      if (state.openedEnvelopes.includes(idx)) btn.classList.add("is-opened");

      btn.innerHTML = `
        <span class="mini-env-seal" aria-hidden="true">${state.openedEnvelopes.includes(idx) ? "✦" : "♡"}</span>
        <span class="mini-env-label">${env.etiqueta}</span>
        <span class="mini-env-meta">${state.openedEnvelopes.includes(idx) ? "aberto · reler" : "tocar para abrir"}</span>
      `;

      btn.addEventListener("click", () => {
        sparkleFromEl(btn, 14, false);
        window.ambientSound?.chime("envelope");

        if (!state.openedEnvelopes.includes(idx)) {
          state.openedEnvelopes.push(idx);
          saveState();
          btn.classList.add("is-opened");
          const seal = btn.querySelector(".mini-env-seal");
          const meta = btn.querySelector(".mini-env-meta");
          if (seal) seal.textContent = "✦";
          if (meta) meta.textContent = "aberto · reler";
          updateStatus();
        }

        setText("env-modal-sub", env.subtitulo || "mensagem secreta");
        setText("env-modal-title", env.etiqueta);
        if (modalBody) {
          modalBody.innerHTML = "";
          (env.mensagem || []).forEach((line) => {
            const p = document.createElement("p");
            p.textContent = line;
            modalBody.appendChild(p);
          });
        }
        openModal("envelope-modal");
      });

      grid.appendChild(btn);
    });

    updateStatus();
  }

  /* ------------------------------------------------------------------------
     CAPÍTULO 7 — Epílogo, contagem de Ano Novo & desejo guardado nas estrelas
     ------------------------------------------------------------------------ */
  function updateJourneySummary() {
    setText("sum-reasons", `${state.seenReasons.length}/${C.razoes.itens.length}`);
    setText("sum-stars", `${state.visitedStars.length}/${C.universo.estrelas.length}`);
    setText("sum-dreams", `${state.selectedDreams.length}/${C.sonhos.itens.length}`);
    setText("sum-envelopes", `${state.openedEnvelopes.length}/${C.caixaSecreta.envelopes.length}`);
  }

  function updateCountdown() {
    const label = document.getElementById("countdown-label");
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    const sEl = document.getElementById("cd-secs");
    if (!dEl || !hEl || !mEl || !sEl) return;

    const targetYear = Number(C.identidade.anoNovo) || 2027;
    const target = new Date(targetYear, 0, 1, 0, 0, 0);
    const now = new Date();
    const diff = target.getTime() - now.getTime();

    const absMs = Math.abs(diff);
    const days = Math.floor(absMs / 86400000);
    const hours = Math.floor((absMs % 86400000) / 3600000);
    const mins = Math.floor((absMs % 3600000) / 60000);
    const secs = Math.floor((absMs % 60000) / 1000);

    if (label) {
      label.textContent =
        diff > 0
          ? `Contagem decrescente para ${targetYear}`
          : `Feliz ${targetYear}! Já começámos este novo ano há`;
    }
    dEl.textContent = String(days).padStart(2, "0");
    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");
  }

  function initFinale() {
    const form = document.getElementById("wish-form");
    const input = document.getElementById("wish-input");
    const note = document.getElementById("wish-saved-note");
    const replayAll = document.getElementById("replay-all-btn");

    if (state.wish && note && input) {
      input.value = state.wish;
      note.textContent = `«${state.wish}» — ${C.final.desejoGuardado}`;
      note.hidden = false;
    }

    if (form && input && note) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) {
          input.focus();
          return;
        }
        state.wish = val;
        saveState();
        note.textContent = `«${val}» — ${C.final.desejoGuardado}`;
        note.hidden = false;
        sparkleFromEl(form, 24, true);
        window.ambientSound?.chime("wish");
        if (skyController) skyController.burstWish();
        showToast("Desejo enviado para as estrelas ✨");
      });
    }

    if (replayAll) {
      replayAll.addEventListener("click", () => {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          /* ignore */
        }
        window.location.reload();
      });
    }

    updateCountdown();
    if (countdownTimer) window.clearInterval(countdownTimer);
    countdownTimer = window.setInterval(updateCountdown, 1000);
  }

  /* ------------------------------------------------------------------------
     Modais & Easter Egg secreto
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    const anyOpen = document.querySelector(".modal-backdrop:not([hidden])");
    if (!anyOpen) document.body.style.overflow = "";
  }

  function initModalsAndSecrets() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      const starModal = document.getElementById("star-modal");
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => closeModal(m.id));
      } else if (starModal && !starModal.hidden) {
        if (e.key === "ArrowRight") document.getElementById("star-next-btn")?.click();
        if (e.key === "ArrowLeft") document.getElementById("star-prev-btn")?.click();
      }
    });

    // Easter egg discreto: clicar 3x no emblema da lua ou 2x na lua da entrada
    let brandClicks = 0;
    let brandReset = null;
    const brandBtn = document.getElementById("brand-secret-trigger");
    if (brandBtn) {
      brandBtn.addEventListener("click", () => {
        brandClicks += 1;
        if (brandReset) window.clearTimeout(brandReset);
        brandReset = window.setTimeout(() => (brandClicks = 0), 2400);

        if (brandClicks >= 3) {
          brandClicks = 0;
          sparkleFromEl(brandBtn, 22, true);
          window.ambientSound?.chime("secret");
          openModal("secret-modal");
        } else {
          goToChapter(1);
        }
      });
    }

    let moonClicks = 0;
    let moonReset = null;
    const moonBtn = document.getElementById("entry-moon-secret");
    if (moonBtn) {
      moonBtn.addEventListener("click", () => {
        moonClicks += 1;
        if (moonReset) window.clearTimeout(moonReset);
        moonReset = window.setTimeout(() => (moonClicks = 0), 2000);
        sparkleFromEl(moonBtn, 10, false);

        if (moonClicks >= 2) {
          moonClicks = 0;
          window.ambientSound?.chime("secret");
          openModal("secret-modal");
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Botões globais [data-goto]
     ------------------------------------------------------------------------ */
  function initGotoButtons() {
    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.goto);
        sparkleFromEl(btn, 14, false);
        window.ambientSound?.chime("soft");
        goToChapter(target);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Arranque suave
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateCopy();
    skyController = initSkyCanvas();
    buildChapterRail();
    initAudioControls();
    initLetterChapter();
    initReasonsChapter();
    initUniverseChapter();
    initQuizChapter();
    initDreamsChapter();
    initSecretBoxChapter();
    initFinale();
    initModalsAndSecrets();
    initGotoButtons();
  });
})();
