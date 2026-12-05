(() => {
  const galeriaProjetos = [
    {
      imagem: "assets/new/proj-residencial.jpg",
      titulo: "Residencial com pele de vidro",
      tag: "Residencial",
    },
    {
      imagem: "assets/new/brand-correr.jpg",
      titulo: "Portas de correr para área gourmet",
      tag: "Portas",
    },
    {
      imagem: "assets/new/proj-sacada.jpg",
      titulo: "Integração interna e externa",
      tag: "Fechamento",
    },
    {
      imagem: "assets/new/brand-guarda-corpo.jpg",
      titulo: "Guarda-corpo em vidro temperado",
      tag: "Guarda-corpo",
    },
    {
      imagem: "assets/new/brand-ripado.jpg",
      titulo: "Ripado com textura arquitetônica",
      tag: "Ripados",
    },
    {
      imagem: "assets/new/proj-noite.jpg",
      titulo: "Fachada iluminada ao entardecer",
      tag: "Fachada",
    },
  ];

  const produtosCatalogo = [
    {
      tipo: "janela",
      titulo: "Janela de Correr Slim",
      descricao: "Duas folhas em alumínio com perfil fino e vidro temperado — máxima entrada de luz.",
      codigo: "JAN-4842",
      imagem: "assets/new/catalogo/fix-janela-correr-2.jpg",
      tag: "Residencial",
    },
    {
      tipo: "janela",
      titulo: "Janela Maxim-ar",
      descricao: "Abertura superior para ventilação controlada sem abrir o vão total.",
      codigo: "JAN-1573",
      imagem: "assets/new/catalogo/cat-janela-maxim.jpg",
      tag: "Ventilação",
    },
    {
      tipo: "janela",
      titulo: "Janela de Correr 4 Folhas",
      descricao: "Sistema de correr para vãos largos, com quatro folhas e roldanas de alta performance.",
      codigo: "JAN-4901",
      imagem: "assets/new/catalogo/fix-janela-4folhas-correr.jpg",
      tag: "Vão amplo",
    },
    {
      tipo: "janela",
      titulo: "Janela Maxim-ar Plus",
      descricao: "Versão reforçada com braços laterais, vedação aprimorada e vidro temperado.",
      codigo: "JAN-1620",
      imagem: "assets/jan2.png",
      tag: "Alto desempenho",
    },
    {
      tipo: "janela",
      titulo: "Janela Fixo + Maxim-ar",
      descricao: "Composição mista: painel fixo e folha maxim-ar para luz e ventilação.",
      codigo: "JAN-2108",
      imagem: "assets/new/catalogo/fix-janela-fixo-maxim.jpg",
      tag: "Composição",
    },
    {
      tipo: "porta",
      titulo: "Porta de Correr Panorâmica",
      descricao: "Vãos amplos com deslizamento suave — ideal para salas e áreas gourmet.",
      codigo: "POR-2368",
      imagem: "assets/por1.png",
      tag: "Área social",
    },
    {
      tipo: "porta",
      titulo: "Porta Pivotante Premium",
      descricao: "Entrada com eixo pivotante, presença arquitetônica e acabamento fosco.",
      codigo: "POR-5211",
      imagem: "assets/por2.png",
      tag: "Entrada",
    },
    {
      tipo: "porta",
      titulo: "Porta de Abrir com Vidro",
      descricao: "Folha de abrir em alumínio com vidro temperado e fechadura multiponto.",
      codigo: "POR-3180",
      imagem: "assets/new/catalogo/fix-porta-abrir.jpg",
      tag: "Acesso",
    },
    {
      tipo: "porta",
      titulo: "Porta Balcão de Correr",
      descricao: "Integra sala e área externa com trilho e perfil reforçado.",
      codigo: "POR-2744",
      imagem: "assets/new/catalogo/fix-porta-balcao.jpg",
      tag: "Integração",
    },
    {
      tipo: "porta",
      titulo: "Porta de Entrada Linha Bold",
      descricao: "Visual marcante com alumínio e painel de vidro vertical na lateral.",
      codigo: "POR-5502",
      imagem: "assets/new/catalogo/fix-porta-entrada.jpg",
      tag: "Fachada",
    },
    {
      tipo: "persiana",
      titulo: "Persiana Horizontal Alumínio",
      descricao: "Controle preciso de luz e privacidade com lâminas em alumínio.",
      codigo: "PER-1102",
      imagem: "assets/new/catalogo/cat-persiana.jpg",
      tag: "Privacidade",
    },
    {
      tipo: "persiana",
      titulo: "Persiana Rolô Blackout",
      descricao: "Proteção solar e escurecimento para dormitórios e home office.",
      codigo: "PER-1288",
      imagem: "assets/new/catalogo/fix-persiana-rolo.jpg",
      tag: "Blackout",
    },
    {
      tipo: "guarda",
      titulo: "Guarda-corpo Glass Line",
      descricao: "Vidro temperado com perfil discreto para sacadas e terraços.",
      codigo: "GC-9040",
      imagem: "assets/new/catalogo/cat-guarda-corpo.jpg",
      tag: "Sacada",
    },
    {
      tipo: "guarda",
      titulo: "Guarda-corpo para Escada",
      descricao: "Proteção transparente em mezaninos e escadas com corrimão em inox.",
      codigo: "GC-9185",
      imagem: "assets/new/catalogo/fix-guarda-escada.jpg",
      tag: "Mezanino",
    },
    {
      tipo: "box",
      titulo: "Box de Canto Temperado",
      descricao: "Box em vidro temperado 8 mm com ferragens de alta qualidade.",
      codigo: "BOX-6011",
      imagem: "assets/new/catalogo/cat-box-banho.jpg",
      tag: "Banheiro",
    },
    {
      tipo: "box",
      titulo: "Box Frontal com Porta de Abrir",
      descricao: "Modelo frontal limpo, com vedação e abertura suave.",
      codigo: "BOX-6140",
      imagem: "assets/new/catalogo/fix-box-frontal.jpg",
      tag: "Banheiro",
    },
    {
      tipo: "ripado",
      titulo: "Ripado Arquitetônico Interno",
      descricao: "Painéis ripados para paredes e cabeceiras com leitura contemporânea.",
      codigo: "RIP-3310",
      imagem: "assets/new/catalogo/cat-ripado.jpg",
      tag: "Interior",
    },
    {
      tipo: "ripado",
      titulo: "Ripado para Fachada",
      descricao: "Revestimento ripado externo em alumínio — textura e proteção solar.",
      codigo: "RIP-3455",
      imagem: "assets/new/catalogo/fix-ripado-fachada.jpg",
      tag: "Fachada",
    },
    {
      tipo: "espelho",
      titulo: "Espelho sob Medida",
      descricao: "Espelhos lapidados ou com moldura em alumínio para salas e banheiros.",
      codigo: "ESP-2201",
      imagem: "assets/new/catalogo/cat-espelho.jpg",
      tag: "Acabamento",
    },
    {
      tipo: "sistema",
      titulo: "Fechamento de Sacada",
      descricao: "Sistema deslizante em alumínio e vidro que amplia o uso da sacada o ano todo.",
      codigo: "SAC-7803",
      imagem: "assets/new/catalogo/fix-fechamento-sacada.jpg",
      tag: "Sacada",
    },
    {
      tipo: "sistema",
      titulo: "Fachada em Vidro",
      descricao: "Frente comercial com painéis de vidro e montantes em alumínio.",
      codigo: "FAC-8022",
      imagem: "assets/new/catalogo/fix-fachada-vidro.jpg",
      tag: "Comercial",
    },
  ];

  const redesSociais = [
    { nome: "Instagram", url: "https://www.instagram.com/alumartes_/", icon: "assets/instagram.svg" },
    { nome: "Facebook", url: "https://facebook.com/alumartes", icon: "assets/facebook.svg" },
    { nome: "LinkedIn", url: "https://linkedin.com/company/alumartes", icon: "assets/linkedin.svg" },
  ];

  function renderGaleria() {
    const container = document.getElementById("galeria-projetos");
    if (!container) return;

    container.innerHTML = galeriaProjetos
      .map(
        (proj) => `
      <article class="project-card reveal">
        <img src="${proj.imagem}" alt="${proj.titulo}" loading="lazy">
        <div class="project-card__caption">
          <span class="project-card__tag">${proj.tag}</span>
          <div>${proj.titulo}</div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderCatalogo() {
    const container = document.getElementById("catalogo-produtos");
    if (!container) return;

    container.innerHTML = produtosCatalogo
      .map(
        (item) => `
      <article class="catalogo-card reveal" data-tipo="${item.tipo}">
        <div class="catalogo-card__media">
          <img src="${item.imagem}" alt="${item.titulo}" loading="lazy">
        </div>
        <div class="catalogo-card__info">
          <h3>${item.titulo}</h3>
          <p>${item.descricao}</p>
          <div class="catalogo-meta">
            <span class="catalogo-codigo">COD. ${item.codigo}</span>
            <span class="catalogo-tag">${item.tag}</span>
          </div>
          <a class="catalogo-card__cta" href="https://wa.me/5538998803704?text=${encodeURIComponent(
            `Olá! Quero orçar o produto ${item.titulo} (${item.codigo}).`
          )}" target="_blank" rel="noopener">Orçar no WhatsApp →</a>
        </div>
      </article>`
      )
      .join("");
  }

  function setupCatalogFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = () => document.querySelectorAll(".catalogo-card");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const filter = btn.getAttribute("data-filter");
        cards().forEach((card) => {
          const tipo = card.getAttribute("data-tipo");
          const show = filter === "todos" || tipo === filter;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            card.classList.remove("catalog-enter");
            // reflow to restart enter animation
            void card.offsetWidth;
            card.classList.add("catalog-enter");
          }
        });
      });
    });
  }

  function renderRedes() {
    const redesDiv = document.getElementById("contato-redes");
    if (!redesDiv) return;

    redesDiv.innerHTML = redesSociais
      .map(
        (r) => `
      <a href="${r.url}" target="_blank" rel="noopener" title="${r.nome}" aria-label="${r.nome}">
        <img src="${r.icon}" alt="">
      </a>`
      )
      .join("");
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Stagger siblings inside grids/rails
    document.querySelectorAll(".services-bento, .lines-grid, .materials__strip, .stats-strip, .process-rail, .quotes-rail, .projects-masonry, .catalogo-grid, .faq-list").forEach((group) => {
      [...group.children].forEach((child, i) => {
        if (!child.classList.contains("reveal") && !child.querySelector?.(".reveal")) {
          child.style.setProperty("--reveal-delay", `${Math.min(i * 70, 420)}ms`);
        }
        if (child.classList.contains("reveal")) {
          child.style.setProperty("--reveal-delay", `${Math.min(i * 80, 480)}ms`);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function setupPointerLight() {
    const panels = document.querySelectorAll(
      ".catalogo-card, .contact-panel, .quote-card, .stat-card, .process-step, .section__head--panel"
    );
    panels.forEach((panel) => {
      panel.addEventListener("pointermove", (event) => {
        const rect = panel.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        panel.style.setProperty("--mx", `${x}%`);
        panel.style.setProperty("--my", `${y}%`);
      });
    });
  }

  function setupFlowDecor() {
    document.querySelectorAll(".mat-panel").forEach((el, i) => {
      el.classList.add(i % 2 === 0 ? "flow-float" : "flow-float--alt");
      el.classList.add("shine-sweep");
    });
    document.querySelectorAll(".stat-card").forEach((el, i) => {
      el.classList.add(i % 2 === 0 ? "flow-float--slow" : "flow-float");
    });
    document.querySelectorAll(".line-card, .bento, .project-card").forEach((el) => {
      el.classList.add("shine-sweep");
    });
  }

  function setupScrollFlow() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const heroContent = document.querySelector(".hero__content");
    const floatWa = document.querySelector(".float-wa");
    let ticking = false;
    let currentY = window.scrollY;
    let targetY = window.scrollY;

    const tick = () => {
      currentY += (targetY - currentY) * 0.12;
      const y = currentY;

      if (heroContent) {
        const hero = heroContent.closest(".hero");
        const heroH = hero ? hero.offsetHeight : window.innerHeight;
        const p = Math.min(Math.max(y / heroH, 0), 1);
        heroContent.style.transform = `translate3d(0, ${p * 48}px, 0) scale(${1 - p * 0.04})`;
        heroContent.style.opacity = String(1 - p * 0.55);
      }

      if (floatWa) {
        const bob = Math.sin(y * 0.01) * 4;
        floatWa.style.translate = `0 ${bob}px`;
      }

      document.querySelectorAll(".section").forEach((section) => {
        const rect = section.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.35;
        const offset = (mid - window.innerHeight * 0.5) * -0.04;
        section.style.setProperty("--section-shift", `${offset.toFixed(2)}px`);
      });

      if (Math.abs(targetY - currentY) > 0.3) {
        requestAnimationFrame(tick);
      } else {
        ticking = false;
      }
    };

    const onScroll = () => {
      targetY = window.scrollY;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupBgContinuum() {
    const root = document.querySelector("[data-bg-continuum]");
    if (!root) return;

    const layers = [...root.querySelectorAll(".bg-continuum__layer")];
    if (!layers.length) return;

    layers.forEach((layer) => {
      const src = layer.getAttribute("data-bg-src");
      if (!src) return;
      layer.style.backgroundImage = `url("${src}")`;
      const preload = new Image();
      preload.src = src;
    });

    let ticking = false;
    let smoothed = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);
      smoothed += (progress - smoothed) * (reduceMotion ? 1 : 0.08);

      const segments = Math.max(layers.length - 1, 1);
      const raw = smoothed * segments;
      const from = Math.floor(raw);
      const to = Math.min(from + 1, layers.length - 1);
      const t = easeInOutCubic(raw - from);

      layers.forEach((layer, i) => {
        let opacity = 0;
        if (i === from) opacity = 1 - t;
        if (i === to) opacity = t;
        if (from === to && i === from) opacity = 1;

        if (reduceMotion) {
          layer.style.opacity = i === Math.round(raw) ? "1" : "0";
          layer.style.transform = "none";
          return;
        }

        layer.style.opacity = String(opacity);
        const driftY = (i - raw) * 2.2;
        const scale = 1.05 + Math.abs(i - raw) * 0.02;
        layer.style.transform = `scale(${scale}) translate3d(0, ${driftY}%, 0)`;
        layer.classList.toggle("is-active", opacity > 0.4);
      });

      if (Math.abs(progress - smoothed) > 0.001) {
        requestAnimationFrame(update);
      } else {
        ticking = false;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  function setupSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderGaleria();
    renderCatalogo();
    setupCatalogFilters();
    renderRedes();
    setupReveal();
    setupPointerLight();
    setupFlowDecor();
    setupBgContinuum();
    setupScrollFlow();
    setupSmoothAnchors();
  });
})();
