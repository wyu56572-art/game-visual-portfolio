// ============================================================
// MAIN PORTFOLIO APPLICATION (FLAME EDITION 2026)
// - Ambient Game Spark/Geometric FX Canvas
// - Hero Collage Stage
// - Part 01 Staggered Game UI Architecture
// - Part 02 Side-by-Side Dual Campaigns (Default Vertical Scroll ↔ Spread Switch + Auto-Cruise)
// - Part 03 Rhythmic Spotlight + Duo/Trio Editorial Key Visual Flow
// - Part 04 Dynamic-Accent Commercial Mini-Games + WeChat Modal
// - Pro Lightbox + Anti-Save Context Protection
// ============================================================
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // ---------- Toast & Clipboard ----------
  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }
  window.showToast = showToast;

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`已复制${label || ''}：${text}`);
    } catch (_) {
      showToast(`请手动复制：${text}`);
    }
  }

  // ---------- Subtle Game Spark & HUD Geometry Canvas ----------
  function initAmbientFx() {
    const canvas = document.getElementById('ambient-fx-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = ['#ff5526', '#ff2e88', '#ffd026', '#8b5cf6', '#22d3ee'];
    const particles = [];
    let w = 0, h = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const count = 34;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.26,
        vy: -0.14 - Math.random() * 0.32,
        size: 1.5 + Math.random() * 3.2,
        shape: i % 5 === 0 ? 'star' : (i % 4 === 0 ? 'cross' : (i % 3 === 0 ? 'diamond' : 'dot')),
        color: palette[i % palette.length],
        alpha: 0.16 + Math.random() * 0.44,
        phase: Math.random() * Math.PI * 2
      });
    }

    function draw(ts) {
      requestAnimationFrame(draw);
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;

        const twinkle = 0.65 + 0.35 * Math.sin(ts * 0.002 + p.phase);
        ctx.save();
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.2;

        if (p.shape === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'cross') {
          const s = p.size * 1.9;
          ctx.beginPath();
          ctx.moveTo(p.x - s, p.y);
          ctx.lineTo(p.x + s, p.y);
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x, p.y + s);
          ctx.stroke();
        } else if (p.shape === 'diamond') {
          const s = p.size * 1.7;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + s, p.y);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - s, p.y);
          ctx.closePath();
          ctx.stroke();
        } else {
          // 4-point game sparkle
          const s = p.size * 2.4;
          const inner = s * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x + inner, p.y - inner);
          ctx.lineTo(p.x + s, p.y);
          ctx.lineTo(p.x + inner, p.y + inner);
          ctx.lineTo(p.x, p.y + s);
          ctx.lineTo(p.x - inner, p.y + inner);
          ctx.lineTo(p.x - s, p.y);
          ctx.lineTo(p.x - inner, p.y - inner);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }

    requestAnimationFrame(draw);
  }

  // ---------- Pro High-Res Lightbox ----------
  const Lightbox = (() => {
    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    const imgWrap = document.getElementById('lb-img-wrap');
    const titleEl = document.getElementById('lightbox-title');
    const resEl = document.getElementById('lightbox-res');
    const descEl = document.getElementById('lightbox-desc');
    const counterEl = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');

    let items = [];
    let index = 0;
    let scale = 1, tx = 0, ty = 0;
    let dragging = false, sx = 0, sy = 0;

    function applyTransform() {
      imgEl.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      imgWrap.classList.toggle('is-zoomed', scale > 1.02);
    }
    function resetZoom() { scale = 1; tx = 0; ty = 0; applyTransform(); }
    function setZoom(nextScale) {
      scale = Math.max(0.6, Math.min(nextScale, 5));
      if (scale <= 1.01) { tx = 0; ty = 0; }
      applyTransform();
    }

    function render() {
      const it = items[index];
      if (!it) return;
      resetZoom();
      imgEl.src = it.full;
      imgEl.alt = it.title || '';
      titleEl.textContent = it.title || '';
      resEl.textContent = it.res || '';
      descEl.textContent = it.desc || '';
      counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      const multi = items.length > 1;
      prevBtn.style.display = multi ? '' : 'none';
      nextBtn.style.display = multi ? '' : 'none';
    }

    function open(list, startIndex = 0) {
      items = list;
      index = Math.max(0, Math.min(startIndex, list.length - 1));
      render();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }
    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }
    function step(delta) {
      if (items.length <= 1) return;
      index = (index + delta + items.length) % items.length;
      render();
    }

    document.getElementById('lb-close')?.addEventListener('click', close);
    document.getElementById('lightbox-backdrop')?.addEventListener('click', close);
    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));
    document.getElementById('lb-zoom-in')?.addEventListener('click', () => setZoom(scale * 1.3));
    document.getElementById('lb-zoom-out')?.addEventListener('click', () => setZoom(scale / 1.3));
    document.getElementById('lb-zoom-fit')?.addEventListener('click', resetZoom);
    document.getElementById('lb-zoom-100')?.addEventListener('click', () => setZoom(scale > 1.5 ? 1 : 2.1));

    imgWrap?.addEventListener('wheel', (e) => {
      if (!modal.classList.contains('open')) return;
      e.preventDefault();
      setZoom(scale * (e.deltaY > 0 ? 0.88 : 1.14));
    }, { passive: false });

    imgWrap?.addEventListener('mousedown', (e) => {
      if (scale <= 1.02) return;
      dragging = true;
      sx = e.clientX - tx;
      sy = e.clientY - ty;
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      tx = e.clientX - sx;
      ty = e.clientY - sy;
      applyTransform();
    });
    window.addEventListener('mouseup', () => { dragging = false; });
    imgWrap?.addEventListener('dblclick', () => { if (scale > 1.2) resetZoom(); else setZoom(2.1); });

    window.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === '+' || e.key === '=') setZoom(scale * 1.25);
      else if (e.key === '-') setZoom(scale / 1.25);
    });

    return { open, close };
  })();

  // ---------- WeChat Mini-Program Modal ----------
  const WxModal = (() => {
    const modal = document.getElementById('wx-modal');
    const titleEl = document.getElementById('wx-modal-title');
    const linkEl = document.getElementById('wx-modal-link');
    const copyBtn = document.getElementById('wx-copy-btn');
    const directBtn = document.getElementById('wx-direct-btn');
    let currentLink = '';

    function open(gameName, wxLink) {
      currentLink = wxLink;
      titleEl.textContent = gameName;
      linkEl.textContent = wxLink;
      directBtn.href = wxLink;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }
    function close() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    document.getElementById('wx-close')?.addEventListener('click', close);
    document.getElementById('wx-backdrop')?.addEventListener('click', close);
    copyBtn?.addEventListener('click', () => copyText(currentLink, '微信小程序口令'));
    directBtn?.addEventListener('click', (e) => {
      copyText(currentLink, '微信小程序口令（微信内打开可直接跳转）');
      if (!/MicroMessenger/i.test(navigator.userAgent)) e.preventDefault();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
    return { open, close };
  })();

  // ---------- 00 // Hero 4-Card Interlocking KV Collage + GPU 2.5D Parallax ----------
  function initHeroShowcase() {
    const stackEl = document.getElementById('hero-kv-stack');
    const showcaseEl = document.getElementById('hero-kv-showcase');
    const items = DATA.heroCollage;
    if (!stackEl || !items || items.length === 0) return;

    stackEl.innerHTML = items.map((item, idx) => `
      <button type="button" class="kv-collage-card kv-slot-${item.slot}" data-collage-idx="${idx}" aria-label="点击查看大图：${item.title}">
        <img src="${item.thumb}" alt="${item.title}" decoding="async" draggable="false" />
        <div class="kv-collage-caption">
          <span class="kv-collage-tag">${item.tag}</span>
          <span class="kv-collage-zoom">INSPECT ↗</span>
        </div>
      </button>
    `).join('');

    const cards = Array.from(stackEl.querySelectorAll('.kv-collage-card'));
    const depths = [10, -12, 15, 20];

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const lbList = items.map((it) => ({
          full: it.full,
          title: it.title,
          desc: it.desc,
          res: it.res
        }));
        Lightbox.open(lbList, parseInt(card.dataset.collageIdx, 10));
      });
    });

    // Butter-smooth GPU mouse parallax inside Hero showcase
    if (showcaseEl && window.matchMedia('(pointer: fine)').matches) {
      let targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = 0;

      const tick = () => {
        curX += (targetX - curX) * 0.12;
        curY += (targetY - curY) * 0.12;
        cards.forEach((card, i) => {
          const d = depths[i] || 10;
          card.style.setProperty('--px', `${(curX * d).toFixed(2)}px`);
          card.style.setProperty('--py', `${(curY * d).toFixed(2)}px`);
        });
        if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };

      showcaseEl.addEventListener('mousemove', (e) => {
        const rect = showcaseEl.getBoundingClientRect();
        targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });

      showcaseEl.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });
    }
  }

  // ---------- 01 // Render Staggered Game UI Projects ----------
  function renderUIProjects() {
    const root = document.getElementById('ui-projects-container');
    if (!root) return;

    root.innerHTML = DATA.uiProjects.map((proj) => `
      <article class="ui-project-block ${proj.themeClass || ''} reveal" id="ui-${proj.id}">
        <div class="ui-project-head">
          <div class="ui-project-left">
            <span class="ui-badge ui-badge-${proj.badgeAccent}">${proj.badge}</span>
            <h3 class="ui-project-title">${proj.title}</h3>
            <p class="ui-project-sub">${proj.subtitle}</p>
            <p class="ui-project-desc">${proj.desc}</p>
          </div>

          <div class="ui-spec-card">
            <div class="spec-group">
              <span class="spec-label">COLOR SYSTEM // 点击复制色值</span>
              <div class="color-swatch-list">
                ${proj.colors.map((hex) => `
                  <button type="button" class="color-chip" data-copy="${hex}" data-copy-label="色值">
                    <span class="color-dot" style="background:${hex}"></span>
                    <span>${hex}</span>
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="spec-group">
              <span class="spec-label">TYPOGRAPHY // 字体系统</span>
              <div class="font-pill-list">
                ${proj.fonts.map((f) => `<span class="font-pill">${f}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="ui-boards-grid cols-${proj.columns}">
          ${proj.boards.map((b, bIdx) => `
            <button type="button" class="ui-board-card" data-proj="${proj.id}" data-idx="${bIdx}">
              <div class="board-media">
                <img src="${b.thumb}" alt="${proj.title} ${b.title}" loading="lazy" />
                <span class="board-tag-tl">${b.tag || ''}</span>
                <span class="board-zoom-pill">点击高清鉴赏 ↗</span>
              </div>
              <div class="board-body">
                <h4>${b.title}</h4>
                <p>${b.desc}</p>
                <span class="board-res">${b.res}</span>
              </div>
            </button>
          `).join('')}
        </div>
      </article>
    `).join('');

    root.querySelectorAll('.ui-board-card').forEach((card) => {
      card.addEventListener('click', () => {
        const proj = DATA.uiProjects.find((p) => p.id === card.dataset.proj);
        if (!proj) return;
        const list = proj.boards.map((b) => ({
          full: b.full,
          title: `${proj.title} · ${b.title}`,
          desc: b.desc,
          res: b.res
        }));
        Lightbox.open(list, parseInt(card.dataset.idx, 10));
      });
    });
  }

  // ---------- 02 // Render Side-by-Side Dual Campaigns (Screenshot 1 Style!) ----------
  function renderCampaigns() {
    const root = document.getElementById('campaigns-container');
    if (!root) return;

    const autoScrollTimers = new Map();

    root.innerHTML = DATA.campaigns.map((camp) => `
      <article class="campaign-dual-card camp-${camp.pillTheme} ${camp.featured ? 'is-featured' : ''} reveal" data-camp-id="${camp.id}">
        <div class="camp-info-col">
          <div class="camp-card-top">
            <span class="camp-game-eyebrow">${camp.code} // ${camp.game}</span>
            <span class="camp-type-pill camp-pill-${camp.pillTheme}">${camp.pill}</span>
          </div>

          <h3 class="camp-card-title">${camp.title}</h3>
          <p class="camp-card-sub">${camp.subtitle}</p>
          <p class="camp-card-desc">${camp.desc}</p>

          ${camp.highlights && camp.highlights.length ? `
            <ul class="camp-highlights">
              ${camp.highlights.map((h) => `<li><span>✦</span><em>${h}</em></li>`).join('')}
            </ul>
          ` : ''}

          <div class="camp-spec-strip">
            <div class="camp-spec-box">
              <span>长图分辨率</span>
              <strong>${camp.specs.longRes}</strong>
            </div>
            <div class="camp-spec-box">
              <span>横版拆解图</span>
              <strong>${camp.specs.spreadRes}</strong>
            </div>
            <div class="camp-spec-box">
              <span>视觉调性</span>
              <strong>${camp.specs.tone}</strong>
            </div>
          </div>

          <div class="camp-controls-row">
            <div class="camp-mode-tabs" role="tablist" aria-label="视图模式切换">
              <button type="button" class="mode-btn active" data-mode="long">长图滚览</button>
              <button type="button" class="mode-btn" data-mode="spread">横版平铺拆解</button>
            </div>
            <div class="camp-right-actions">
              <button type="button" class="campaign-action-btn camp-autoscroll-btn">▶ 自动巡航</button>
              <button type="button" class="campaign-action-btn camp-lightbox-btn">全屏放大</button>
            </div>
          </div>
        </div>

        <div class="camp-stage-col">
          <div class="camp-viewport-wrap">
            <!-- Stacked GPU Layers: ZERO display:none re-decode stutter! -->
            <div class="camp-view-layer campaign-long-viewport is-active" data-panel="long">
              <img src="${camp.long.view}" alt="${camp.title} 竖版长图" decoding="async" />
            </div>

            <div class="camp-view-layer campaign-spread-view" data-panel="spread">
              <img src="${camp.spread.thumb}" alt="${camp.title} 横版平铺拆解" decoding="async" />
            </div>
          </div>

          <div class="camp-card-foot">
            <span class="camp-res-label">${camp.long.res}</span>
            <div class="camp-progress-inline">
              <div class="long-progress-track"><div class="long-progress-fill"></div></div>
              <span class="long-scroll-pct">0%</span>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    root.querySelectorAll('.campaign-dual-card').forEach((card) => {
      const camp = DATA.campaigns.find((c) => c.id === card.dataset.campId);
      if (!camp) return;

      const longPanel = card.querySelector('[data-panel="long"]');
      const spreadPanel = card.querySelector('[data-panel="spread"]');
      const longImg = longPanel.querySelector('img');
      const progressWrap = card.querySelector('.camp-progress-inline');
      const progressFill = card.querySelector('.long-progress-fill');
      const pctLabel = card.querySelector('.long-scroll-pct');
      const resLabel = card.querySelector('.camp-res-label');
      const autoBtn = card.querySelector('.camp-autoscroll-btn');
      const lbBtn = card.querySelector('.camp-lightbox-btn');

      let activeMode = 'long';

      function stopAutoScroll() {
        const rafId = autoScrollTimers.get(camp.id);
        if (rafId) {
          cancelAnimationFrame(rafId);
          autoScrollTimers.delete(camp.id);
        }
        autoBtn.classList.remove('is-scrolling');
        autoBtn.textContent = '▶ 自动巡航';
      }

      function startAutoScroll() {
        stopAutoScroll();
        autoBtn.classList.add('is-scrolling');
        autoBtn.textContent = '❚❚ 暂停巡航';
        let lastTs = performance.now();
        const step = (ts) => {
          const dt = Math.min((ts - lastTs) / 1000, 0.05);
          lastTs = ts;
          const maxScroll = longPanel.scrollHeight - longPanel.clientHeight;
          if (longPanel.scrollTop >= maxScroll - 2) {
            stopAutoScroll();
            return;
          }
          longPanel.scrollTop += 135 * dt;
          autoScrollTimers.set(camp.id, requestAnimationFrame(step));
        };
        autoScrollTimers.set(camp.id, requestAnimationFrame(step));
      }

      card.querySelectorAll('.mode-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.dataset.mode === activeMode) return;
          activeMode = btn.dataset.mode;
          card.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
          stopAutoScroll();

          if (activeMode === 'long') {
            longPanel.classList.add('is-active');
            spreadPanel.classList.remove('is-active');
            autoBtn.style.display = '';
            progressWrap.style.opacity = '1';
            resLabel.textContent = camp.long.res;
          } else {
            longPanel.classList.remove('is-active');
            spreadPanel.classList.add('is-active');
            autoBtn.style.display = 'none';
            progressWrap.style.opacity = '0';
            resLabel.textContent = camp.spread.res;
          }
        });
      });

      autoBtn.addEventListener('click', () => {
        if (autoScrollTimers.has(camp.id)) stopAutoScroll();
        else startAutoScroll();
      });

      longPanel.addEventListener('scroll', () => {
        const maxScroll = Math.max(1, longPanel.scrollHeight - longPanel.clientHeight);
        const pct = Math.min(100, Math.round((longPanel.scrollTop / maxScroll) * 100));
        progressFill.style.width = `${pct}%`;
        pctLabel.textContent = `${pct}%`;
      });

      longPanel.addEventListener('wheel', () => {
        if (autoScrollTimers.has(camp.id)) stopAutoScroll();
      }, { passive: true });

      const openCampaignLightbox = () => {
        const list = [
          { full: camp.long.full, title: `${camp.title} · ${camp.long.label}`, desc: camp.desc, res: camp.long.res },
          { full: camp.spread.full, title: `${camp.title} · ${camp.spread.label}`, desc: camp.desc, res: camp.spread.res }
        ];
        Lightbox.open(list, activeMode === 'long' ? 0 : 1);
      };

      longImg.addEventListener('click', openCampaignLightbox);
      spreadPanel.addEventListener('click', openCampaignLightbox);
      lbBtn.addEventListener('click', openCampaignLightbox);
    });
  }

  // ---------- 03 // Render Rhythmic Editorial Key Visuals (Spotlight + Alternating Rows!) ----------
  function initKeyVisuals() {
    const filterBar = document.getElementById('kv-filter-bar');
    const flowRoot = document.getElementById('kv-grid');
    if (!filterBar || !flowRoot) return;

    let activeCat = 'all';

    function countFor(catId) {
      if (catId === 'all') return DATA.keyVisuals.length;
      return DATA.keyVisuals.filter((k) => k.category === catId).length;
    }

    filterBar.innerHTML = DATA.kvCategories.map((c) => `
      <button type="button" class="filter-pill ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}" role="tab" aria-selected="${c.id === 'all'}">
        <span>${c.label}</span>
        <em>${String(countFor(c.id)).padStart(2, '0')}</em>
      </button>
    `).join('');

    function buildSpotlightCard(kv, idx, reversed) {
      const mediaHtml = `
        <div class="kv-spotlight-media">
          <img src="${kv.thumb}" alt="${kv.game} ${kv.title}" loading="lazy" />
        </div>
      `;
      const bodyHtml = `
        <div class="kv-spotlight-body">
          <div>
            <div class="kv-meta-line">
              <span class="kv-meta-pill">${kv.tagMeta}</span>
              <span class="kv-res-text">${kv.res}</span>
            </div>
            <span class="kv-spotlight-game">${kv.game}</span>
            <h3 class="kv-spotlight-title">${kv.title}</h3>
            <p class="kv-spotlight-sub">${kv.subtitle}</p>
            <p class="kv-spotlight-desc">${kv.desc}</p>
          </div>
          <div class="kv-spotlight-cta">
            <span>点击进入全屏细节审阅</span>
            <span>→</span>
          </div>
        </div>
      `;
      return `
        <button type="button" class="kv-spotlight-card ${reversed ? 'is-reversed' : ''}" data-kv-idx="${idx}">
          ${reversed ? (bodyHtml + mediaHtml) : (mediaHtml + bodyHtml)}
        </button>
      `;
    }

    function buildStandardCard(kv, idx, delayMs) {
      return `
        <button type="button" class="kv-card" data-kv-idx="${idx}" style="animation-delay:${delayMs}ms">
          <div class="kv-media">
            <img src="${kv.thumb}" alt="${kv.game} ${kv.title}" loading="lazy" />
            <span class="kv-hover-cta">全屏鉴赏 ↗</span>
          </div>
          <div class="kv-body">
            <div class="kv-meta-line">
              <span class="kv-meta-pill">${kv.tagMeta}</span>
              <span class="kv-res-text">${kv.res}</span>
            </div>
            <span class="kv-game">${kv.game}</span>
            <h4>${kv.title}</h4>
            <p>${kv.desc}</p>
          </div>
        </button>
      `;
    }

    function renderFlow() {
      const list = activeCat === 'all'
        ? DATA.keyVisuals
        : DATA.keyVisuals.filter((k) => k.category === activeCat);

      let html = '';
      if (list.length === 13) {
        // Curated Magazine Rhythm: 1 Spotlight + 2 Duo + 3 Trio + 1 Reversed Spotlight + 2 Duo + 2 Duo + 2 Duo = 13!
        html += buildSpotlightCard(list[0], 0, false);
        html += `<div class="kv-row-duo">${buildStandardCard(list[1], 1, 60)}${buildStandardCard(list[2], 2, 120)}</div>`;
        html += `<div class="kv-row-trio">${buildStandardCard(list[3], 3, 60)}${buildStandardCard(list[4], 4, 110)}${buildStandardCard(list[5], 5, 160)}</div>`;
        html += buildSpotlightCard(list[6], 6, true);
        html += `<div class="kv-row-duo">${buildStandardCard(list[7], 7, 60)}${buildStandardCard(list[8], 8, 120)}</div>`;
        html += `<div class="kv-row-duo">${buildStandardCard(list[9], 9, 60)}${buildStandardCard(list[10], 10, 120)}</div>`;
        html += `<div class="kv-row-duo">${buildStandardCard(list[11], 11, 60)}${buildStandardCard(list[12], 12, 120)}</div>`;
      } else if (list.length === 4) {
        // 1 Spotlight + 2 Duo + 1 Reversed Spotlight = 4!
        html += buildSpotlightCard(list[0], 0, false);
        html += `<div class="kv-row-duo">${buildStandardCard(list[1], 1, 70)}${buildStandardCard(list[2], 2, 130)}</div>`;
        html += buildSpotlightCard(list[3], 3, true);
      } else if (list.length === 3) {
        // 1 Spotlight + 2 Duo = 3!
        html += buildSpotlightCard(list[0], 0, false);
        html += `<div class="kv-row-duo">${buildStandardCard(list[1], 1, 70)}${buildStandardCard(list[2], 2, 130)}</div>`;
      } else if (list.length > 0) {
        html += buildSpotlightCard(list[0], 0, false);
        if (list.length > 1) {
          html += `<div class="kv-row-duo">${list.slice(1).map((kv, i) => buildStandardCard(kv, i + 1, i * 60)).join('')}</div>`;
        }
      }

      flowRoot.innerHTML = html;

      flowRoot.querySelectorAll('[data-kv-idx]').forEach((card) => {
        card.addEventListener('click', () => {
          const lbList = list.map((kv) => ({
            full: kv.full,
            title: `${kv.game} · ${kv.title}`,
            desc: kv.desc,
            res: `${kv.res} px`
          }));
          Lightbox.open(lbList, parseInt(card.dataset.kvIdx, 10));
        });
      });
    }

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      filterBar.querySelectorAll('.filter-pill').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderFlow();
    });

    renderFlow();
  }

  // ---------- 04 // Render Commercial WeChat Mini-Games ----------
  function initMiniGames() {
    const tabsEl = document.getElementById('minigame-tabs');
    const stageEl = document.getElementById('minigame-stage');
    if (!tabsEl || !stageEl) return;

    let activeId = DATA.minigames[0].id;

    function renderTabs() {
      tabsEl.innerHTML = DATA.minigames.map((g) => `
        <button type="button" class="mg-tab ${g.id === activeId ? 'active' : ''}" data-mg-id="${g.id}" style="--tab-accent:${g.accent}" role="tab" aria-selected="${g.id === activeId}">
          <img class="mg-tab-thumb" src="${g.cover}" alt="${g.name}" loading="lazy" />
          <div class="mg-tab-info">
            <strong>${g.name}</strong>
            <span class="mg-status-pill ${g.status === 'launched' ? 'mg-status-launched' : 'mg-status-complete'}">
              ${g.status === 'launched' ? '● 已上线' : '◆ 美术完结'}
            </span>
          </div>
        </button>
      `).join('');
    }

    function renderStage() {
      const g = DATA.minigames.find((item) => item.id === activeId);
      if (!g) return;
      const isLaunched = g.status === 'launched' && Boolean(g.wechatLink);
      stageEl.style.setProperty('--mg-accent', g.accent);

      stageEl.innerHTML = `
        <div class="mg-dossier">
          <div>
            <div class="mg-header-badges">
              <span class="mg-code">${g.code}</span>
              <span class="mg-status-pill ${isLaunched ? 'mg-status-launched' : 'mg-status-complete'}">${g.statusText}</span>
              <span class="mg-genre">${g.genre}</span>
              <span class="mg-genre">${g.style}</span>
            </div>
            <div class="mg-title-row">
              <h3>${g.name}</h3>
              <span>${g.en}</span>
            </div>
            <p class="mg-desc">${g.desc}</p>
            <div class="mg-role"><strong>负责模块与交付：</strong>${g.role}</div>
          </div>

          <div class="mg-action-box ${isLaunched ? 'is-launched' : ''}">
            ${isLaunched ? `
              <span class="mg-action-label">WECHAT MINI-GAME // 线上可体验</span>
              <div class="mg-wx-code">${g.wechatLink}</div>
              <div class="mg-action-btns">
                <button type="button" class="btn-wx-primary" id="mg-open-wx">体验微信小游戏 ↗</button>
                <button type="button" class="btn-wx-secondary" id="mg-copy-wx">复制口令</button>
              </div>
            ` : `
              <span class="mg-action-label">ART PRODUCTION COMPLETE // 完整美术展示</span>
              <p class="mg-unreleased-note">该项目游戏美术全案（含角色、界面、多主题关卡与交互流程）已全部制作交付完结，目前暂未公开上线，以下为全套实机视觉资产展示。</p>
            `}
          </div>
        </div>

        <div class="mg-gallery-head">
          <span>ART ASSETS // 实机界面与场景全览（共 ${g.screens.length} 张）</span>
          <span>点击任意画面进入高清画廊</span>
        </div>

        <div class="mg-screens-grid">
          ${g.screens.map((sc, idx) => `
            <button type="button" class="mg-screen-card" data-screen-idx="${idx}">
              <div class="mg-screen-frame">
                <img src="assets/minigames/${g.id}/thumb/${sc.num}.jpg" alt="${g.name} - ${sc.label}" loading="lazy" />
                <span class="mg-screen-num">${sc.num}</span>
              </div>
              <div class="mg-screen-label">${sc.label}</div>
            </button>
          `).join('')}
        </div>
      `;

      document.getElementById('mg-open-wx')?.addEventListener('click', () => WxModal.open(g.name, g.wechatLink));
      document.getElementById('mg-copy-wx')?.addEventListener('click', () => copyText(g.wechatLink, `${g.name} 小程序口令`));

      stageEl.querySelectorAll('.mg-screen-card').forEach((card) => {
        card.addEventListener('click', () => {
          const lbList = g.screens.map((sc) => ({
            full: `assets/minigames/${g.id}/full/${sc.num}.jpg`,
            title: `${g.name} · ${sc.label}`,
            desc: `${g.statusText} · ${g.genre} · ${g.style}`,
            res: `SCREEN ${sc.num} / ${String(g.screens.length).padStart(2, '0')}`
          }));
          Lightbox.open(lbList, parseInt(card.dataset.screenIdx, 10));
        });
      });
    }

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.mg-tab');
      if (!btn || btn.dataset.mgId === activeId) return;
      activeId = btn.dataset.mgId;
      renderTabs();
      renderStage();
    });

    renderTabs();
    renderStage();
  }

  // ---------- Global Interactions, Anti-Save Protection, ScrollSpy & Reveal ----------
  function initGlobalInteractions() {
    // Protect artwork images from casual right-click save
    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('img, canvas')) {
        e.preventDefault();
        showToast('🔒 作品集资产受版权保护 · 仅限在线预览');
      }
    });

    document.addEventListener('click', (e) => {
      const copyEl = e.target.closest('[data-copy]');
      if (!copyEl) return;
      copyText(copyEl.dataset.copy, copyEl.dataset.copyLabel || '');
    });

    // Top-Right WeChat QR Popover Controller
    const qrBtn = document.getElementById('nav-wechat-btn');
    const qrPop = document.getElementById('wechat-qr-popover');
    const qrClose = document.getElementById('qr-pop-close');

    function setQrOpen(isOpen) {
      if (!qrPop || !qrBtn) return;
      qrPop.classList.toggle('open', isOpen);
      qrPop.setAttribute('aria-hidden', String(!isOpen));
      qrBtn.setAttribute('aria-expanded', String(isOpen));
    }

    qrBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setQrOpen(!qrPop.classList.contains('open'));
    });
    qrClose?.addEventListener('click', () => setQrOpen(false));
    document.getElementById('about-open-qr')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setQrOpen(true);
    });
    document.addEventListener('click', (e) => {
      if (qrPop?.classList.contains('open') && !e.target.closest('.nav-wechat-wrap')) {
        setQrOpen(false);
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && qrPop?.classList.contains('open')) setQrOpen(false);
    });

    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    menuBtn?.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!open));
    });
    drawer?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });

    const progressEl = document.getElementById('scroll-progress');
    const sections = ['hero', 'ui-systems', 'campaigns', 'key-visuals', 'minigames', 'spine-studio', 'about']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link');
    const railItems = document.querySelectorAll('.rail-item');

    let scrollTicking = false;
    function updateScrollState() {
      scrollTicking = false;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, (window.scrollY / docH) * 100);
      if (progressEl) progressEl.style.width = `${pct}%`;

      let currentId = 'hero';
      const pivot = window.scrollY + window.innerHeight * 0.34;
      for (const sec of sections) {
        if (sec.offsetTop <= pivot) currentId = sec.id;
      }
      // At very bottom of page, highlight 'about' cleanly
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        currentId = 'about';
      }
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.section === currentId));
      railItems.forEach((a) => a.classList.toggle('active', a.dataset.section === currentId));
    }

    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollState);
      }
    }, { passive: true });
    updateScrollState();

    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && window.innerWidth > 680) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '120px 0px 120px 0px' });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    initAmbientFx();
    initHeroShowcase();
    renderUIProjects();
    renderCampaigns();
    initKeyVisuals();
    initMiniGames();
    initGlobalInteractions();
  });
})();
