// ============================================================
// PROTECTED SPINE 3.8 WEBGL VAULT STUDIO (VIEW-ONLY)
// - Decodes obfuscated .pak single-file bundles in memory
// - Immediately revokes transient Blob URLs after GPU texture upload
// - Zero file download / zero drag-drop / zero export
// - Context menu & drag blocked on WebGL stage
// ============================================================
(function () {
  const CAT_LABELS = {
    character: '角色动作',
    entrance: '角色入场',
    ui: 'UI 交互',
    vfx: '战斗特效'
  };

  function unscrambleBytes(data, keyStr) {
    const key = new TextEncoder().encode(keyStr);
    const out = new Uint8Array(data.length);
    const klen = key.length;
    for (let i = 0; i < data.length; i++) {
      const k = key[i % klen] ^ ((i * 31 + 17) & 0xff);
      out[i] = data[i] ^ k;
    }
    return out;
  }

  function decodeVaultBuffer(arrayBuffer, vaultId) {
    const view = new DataView(arrayBuffer);
    if (arrayBuffer.byteLength < 18) throw new Error('Invalid vault envelope');
    const magic = String.fromCharCode(
      view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3)
    );
    if (magic !== 'YWSP') throw new Error('Vault signature mismatch');

    const fmtFlag = view.getUint8(5);
    const format = fmtFlag === 1 ? 'skel' : 'json';
    const atlasLen = view.getUint32(6, true);
    const dataLen = view.getUint32(10, true);
    const pngLen = view.getUint32(14, true);

    const encrypted = new Uint8Array(arrayBuffer, 18);
    const raw = unscrambleBytes(encrypted, `${vaultId}::YWH2026`);

    const atlasBytes = raw.subarray(0, atlasLen);
    const dataBytes = raw.subarray(atlasLen, atlasLen + dataLen);
    const pngBytes = raw.subarray(atlasLen + dataLen, atlasLen + dataLen + pngLen);

    const decoder = new TextDecoder('utf-8');
    const atlasText = decoder.decode(atlasBytes);
    const dataPayload = format === 'skel'
      ? new Uint8Array(dataBytes)
      : JSON.parse(decoder.decode(dataBytes));

    return { format, atlasText, dataPayload, pngBytes };
  }

  class ProtectedSpineStudio {
    constructor() {
      this.catalog = Array.isArray(window.SPINE_CATALOG) ? window.SPINE_CATALOG : [];
      this.filtered = [];
      this.activeCategory = 'featured';
      this.searchQuery = '';
      this.currentRig = null;
      this.loadToken = 0;

      // WebGL & Spine 3.8 runtime objects
      this.gl = null;
      this.shader = null;
      this.batcher = null;
      this.mvp = null;
      this.skeletonRenderer = null;
      this.skeleton = null;
      this.animationState = null;
      this.currentTexture = null;

      // View & playback state
      this.camX = 0;
      this.camY = 0;
      this.camZoom = 1.0;
      this.baseZoom = 1.0;
      this.baseCamX = 0;
      this.baseCamY = 0;
      this.isPlaying = true;
      this.isLooping = true;
      this.isScrubbing = false;
      this.speed = 1.0;
      this.showBones = false;
      this.pmaEnabled = true;
      this.bgMode = 'grid';
      this.lastFrameTime = performance.now();
      this.isVisibleInViewport = true;
      this.isFullscreen = false;

      // DOM refs
      this.shell = document.getElementById('spine-studio-shell');
      this.canvasWrap = document.getElementById('spine-canvas-wrap');
      this.canvas = document.getElementById('spine-webgl-canvas');
      this.debugCanvas = document.getElementById('spine-debug-canvas');
      this.debugCtx = this.debugCanvas ? this.debugCanvas.getContext('2d') : null;
      this.loadingOverlay = document.getElementById('spine-loading-overlay');
      this.loadingText = document.getElementById('spine-loading-text');

      this.rigListEl = document.getElementById('spine-rig-list');
      this.listCountEl = document.getElementById('spine-list-count');
      this.searchInput = document.getElementById('spine-search');
      this.searchClear = document.getElementById('spine-search-clear');
      this.catTabsEl = document.getElementById('spine-cat-tabs');

      this.activeCodeEl = document.getElementById('spine-active-code');
      this.activeCatEl = document.getElementById('spine-active-cat');
      this.activeFmtEl = document.getElementById('spine-active-fmt');
      this.activeTitleEl = document.getElementById('spine-active-title');
      this.activeDescEl = document.getElementById('spine-active-desc');

      this.hudBonesEl = document.getElementById('spine-hud-bones');
      this.hudSlotsEl = document.getElementById('spine-hud-slots');
      this.hudZoomEl = document.getElementById('spine-hud-zoom');

      this.animPillsEl = document.getElementById('spine-anim-pills');
      this.skinGroupEl = document.getElementById('spine-skin-group');
      this.skinPillsEl = document.getElementById('spine-skin-pills');
      this.playBtn = document.getElementById('spine-play-btn');
      this.loopBtn = document.getElementById('spine-loop-btn');
      this.scrubber = document.getElementById('spine-scrubber');
      this.timeReadout = document.getElementById('spine-time-readout');
      this.speedGroup = document.getElementById('spine-speed-group');

      this.init();
    }

    init() {
      if (!this.canvas || !window.spine || !window.spine.webgl) {
        if (this.loadingText) this.loadingText.textContent = 'WebGL 或 Spine 3.8 引擎未就绪';
        return;
      }

      if (!this.initWebGL()) {
        if (this.loadingText) this.loadingText.textContent = '当前浏览器不支持 WebGL 渲染';
        return;
      }

      this.bindProtection();
      this.bindUI();
      this.bindCanvasInteraction();
      this.observeVisibility();
      this.applyFilter();

      if (this.filtered.length > 0) {
        this.loadRig(this.filtered[0]);
      } else if (this.catalog.length > 0) {
        this.loadRig(this.catalog[0]);
      }

      requestAnimationFrame((ts) => this.renderLoop(ts));
    }

    initWebGL() {
      const gl = this.canvas.getContext('webgl', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false
      });
      if (!gl) return false;

      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      this.gl = gl;
      this.shader = spine.webgl.Shader.newTwoColoredTextured(gl);
      this.batcher = new spine.webgl.PolygonBatcher(gl);
      this.mvp = new spine.webgl.Matrix4();
      this.skeletonRenderer = new spine.webgl.SkeletonRenderer(gl);
      this.skeletonRenderer.premultipliedAlpha = true;
      return true;
    }

    bindProtection() {
      if (!this.shell) return;
      // Block context menu and drag/drop inside the Spine studio
      this.shell.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        window.showToast?.('🔒 Spine 动效受版权加密保护 · 仅限作品集在线预览');
      });
      ['dragenter', 'dragover', 'drop'].forEach((ev) => {
        this.shell.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
        });
      });
    }

    observeVisibility() {
      if (!('IntersectionObserver' in window) || !this.shell) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          this.isVisibleInViewport = entry.isIntersecting || this.isFullscreen;
        });
      }, { rootMargin: '220px' });
      io.observe(this.shell);
    }

    bindUI() {
      this.catTabsEl?.addEventListener('click', (e) => {
        const btn = e.target.closest('.spine-cat-btn');
        if (!btn) return;
        this.activeCategory = btn.dataset.cat;
        this.catTabsEl.querySelectorAll('.spine-cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
        this.applyFilter();
      });

      this.searchInput?.addEventListener('input', () => {
        this.searchQuery = this.searchInput.value.trim().toLowerCase();
        if (this.searchClear) this.searchClear.hidden = !this.searchQuery;
        if (this.searchQuery && this.activeCategory === 'featured') {
          this.activeCategory = 'all';
          this.catTabsEl?.querySelectorAll('.spine-cat-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.cat === 'all');
          });
        }
        this.applyFilter();
      });

      this.searchClear?.addEventListener('click', () => {
        this.searchInput.value = '';
        this.searchQuery = '';
        this.searchClear.hidden = true;
        this.applyFilter();
      });

      document.getElementById('spine-prev-rig')?.addEventListener('click', () => this.stepRig(-1));
      document.getElementById('spine-next-rig')?.addEventListener('click', () => this.stepRig(1));

      const fsBtn = document.getElementById('spine-fullscreen-btn');
      fsBtn?.addEventListener('click', () => {
        this.isFullscreen = !this.isFullscreen;
        this.shell.classList.toggle('is-fullscreen', this.isFullscreen);
        document.body.classList.toggle('modal-open', this.isFullscreen);
        fsBtn.textContent = this.isFullscreen ? '✕ 退出全屏' : '⛶ 全屏';
        this.isVisibleInViewport = true;
        setTimeout(() => this.resizeCanvas(true), 50);
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isFullscreen) fsBtn?.click();
      });

      this.canvasWrap?.querySelectorAll('.bg-dot').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.bgMode = btn.dataset.bg;
          this.canvasWrap.querySelectorAll('.bg-dot').forEach((b) => b.classList.toggle('active', b === btn));
          this.canvasWrap.classList.remove('bg-grid-dark', 'bg-solid-dark', 'bg-solid-slate', 'bg-checker');
          const clsMap = { grid: 'bg-grid-dark', dark: 'bg-solid-dark', slate: 'bg-solid-slate', checker: 'bg-checker' };
          this.canvasWrap.classList.add(clsMap[this.bgMode] || 'bg-grid-dark');
        });
      });

      const bonesBtn = document.getElementById('spine-toggle-bones');
      bonesBtn?.addEventListener('click', () => {
        this.showBones = !this.showBones;
        bonesBtn.classList.toggle('active', this.showBones);
        if (!this.showBones && this.debugCtx) {
          this.debugCtx.clearRect(0, 0, this.debugCanvas.width, this.debugCanvas.height);
        }
      });

      const pmaBtn = document.getElementById('spine-toggle-pma');
      pmaBtn?.addEventListener('click', () => {
        this.pmaEnabled = !this.pmaEnabled;
        pmaBtn.classList.toggle('active', this.pmaEnabled);
        if (this.skeletonRenderer) this.skeletonRenderer.premultipliedAlpha = this.pmaEnabled;
      });

      document.getElementById('spine-zoom-in')?.addEventListener('click', () => this.adjustZoom(1.22));
      document.getElementById('spine-zoom-out')?.addEventListener('click', () => this.adjustZoom(1 / 1.22));
      document.getElementById('spine-reset-view')?.addEventListener('click', () => {
        this.camX = this.baseCamX;
        this.camY = this.baseCamY;
        this.camZoom = this.baseZoom;
        this.updateZoomHud();
      });

      this.playBtn?.addEventListener('click', () => {
        this.isPlaying = !this.isPlaying;
        this.playBtn.textContent = this.isPlaying ? '❚❚' : '▶';
      });

      this.loopBtn?.addEventListener('click', () => {
        this.isLooping = !this.isLooping;
        this.loopBtn.classList.toggle('active', this.isLooping);
        const track = this.animationState?.tracks[0];
        if (track) track.loop = this.isLooping;
      });

      this.scrubber?.addEventListener('input', () => {
        this.isScrubbing = true;
        const track = this.animationState?.tracks[0];
        if (track && track.animation) {
          track.trackTime = (parseFloat(this.scrubber.value) / 1000) * track.animation.duration;
        }
      });
      const endScrub = () => { this.isScrubbing = false; };
      this.scrubber?.addEventListener('change', endScrub);
      this.scrubber?.addEventListener('mouseup', endScrub);
      this.scrubber?.addEventListener('touchend', endScrub);

      this.speedGroup?.addEventListener('click', (e) => {
        const btn = e.target.closest('.speed-btn');
        if (!btn) return;
        this.speed = parseFloat(btn.dataset.speed) || 1.0;
        this.speedGroup.querySelectorAll('.speed-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });

      window.addEventListener('resize', () => this.resizeCanvas(false));
    }

    bindCanvasInteraction() {
      let dragging = false;
      let lastX = 0;
      let lastY = 0;

      const onDown = (clientX, clientY) => { dragging = true; lastX = clientX; lastY = clientY; };
      const onMove = (clientX, clientY) => {
        if (!dragging) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.camX -= ((clientX - lastX) * dpr) / this.camZoom;
        this.camY += ((clientY - lastY) * dpr) / this.camZoom;
        lastX = clientX;
        lastY = clientY;
      };

      this.canvas.addEventListener('mousedown', (e) => { if (e.button === 0) onDown(e.clientX, e.clientY); });
      window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
      window.addEventListener('mouseup', () => { dragging = false; });

      this.canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) onDown(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      this.canvas.addEventListener('touchmove', (e) => {
        if (dragging && e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      this.canvas.addEventListener('touchend', () => { dragging = false; });

      this.canvas.addEventListener('wheel', (e) => {
        if (!this.isFullscreen && !e.ctrlKey && !e.shiftKey) return;
        e.preventDefault();
        this.adjustZoom(e.deltaY > 0 ? 0.9 : 1.11);
      }, { passive: false });
    }

    applyFilter() {
      const q = this.searchQuery;
      this.filtered = this.catalog.filter((item) => {
        if (this.activeCategory === 'featured' && !item.featured) return false;
        if (this.activeCategory !== 'all' && this.activeCategory !== 'featured' && item.category !== this.activeCategory) return false;
        if (q) {
          const hay = `${item.name} ${item.code} ${item.desc} ${CAT_LABELS[item.category] || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      this.renderRigList();
    }

    renderRigList() {
      if (!this.rigListEl) return;
      if (this.listCountEl) this.listCountEl.textContent = `显示 ${this.filtered.length} / ${this.catalog.length} 组动画`;

      if (this.filtered.length === 0) {
        this.rigListEl.innerHTML = `<div style="padding:26px 14px;text-align:center;color:var(--text-muted);font-size:13px;">未找到匹配的 Spine 骨骼，请尝试其他关键词</div>`;
        return;
      }

      const activeId = this.currentRig?.id;
      this.rigListEl.innerHTML = this.filtered.map((item) => `
        <button type="button" class="spine-rig-item ${item.id === activeId ? 'active' : ''}" data-rig-id="${item.id}" role="option" aria-selected="${item.id === activeId}">
          <div class="rig-item-top">
            <span class="rig-item-name">${item.featured ? '<i class="rig-star">★</i>' : ''}${item.name}</span>
            <span class="rig-item-code">${item.code}</span>
          </div>
          <div class="rig-item-bottom">
            <span class="rig-cat-tag rig-cat-${item.category}">${CAT_LABELS[item.category] || item.category}</span>
            <span class="rig-fmt-pill">🔒 VAULT</span>
          </div>
        </button>
      `).join('');

      this.rigListEl.querySelectorAll('.spine-rig-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rig = this.catalog.find((r) => r.id === btn.dataset.rigId);
          if (rig) this.loadRig(rig);
        });
      });
    }

    stepRig(delta) {
      const pool = this.filtered.length > 0 ? this.filtered : this.catalog;
      if (pool.length === 0) return;
      const idx = pool.findIndex((r) => r.id === this.currentRig?.id);
      this.loadRig(pool[(idx + delta + pool.length) % pool.length]);
    }

    setLoading(visible, message) {
      if (!this.loadingOverlay) return;
      this.loadingOverlay.classList.toggle('hidden', !visible);
      if (message && this.loadingText) this.loadingText.textContent = message;
    }

    loadImageFromPngBytes(pngBytes) {
      return new Promise((resolve, reject) => {
        const blob = new Blob([pngBytes], { type: 'image/png' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(url);
          resolve(img);
        };
        img.onerror = (e) => {
          URL.revokeObjectURL(url);
          reject(e);
        };
        img.src = url;
      });
    }

    async loadRig(rig) {
      const token = ++this.loadToken;
      this.currentRig = rig;
      this.highlightActiveInList(rig.id);
      this.updateHeaderMeta(rig);
      this.setLoading(true, `正在解码并渲染 ${rig.name}...`);

      try {
        const res = await fetch(`assets/vault/${rig.vault}.pak`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        if (token !== this.loadToken) return;

        const { format, atlasText, dataPayload, pngBytes } = decodeVaultBuffer(buf, rig.vault);
        const img = await this.loadImageFromPngBytes(pngBytes);
        if (token !== this.loadToken) return;

        this.mountSkeletonFromParts(atlasText, img, dataPayload, format);
      } catch (err) {
        if (token !== this.loadToken) return;
        console.error('Vault Spine load error:', rig.id, err);
        this.setLoading(true, `加载失败（${rig.name}）：请通过 HTTP 服务访问本站`);
      }
    }

    mountSkeletonFromParts(atlasText, img, dataPayload, format) {
      const gl = this.gl;

      const pmaMatch = atlasText.match(/pma\s*:\s*(true|false)/i);
      this.pmaEnabled = pmaMatch ? (pmaMatch[1].toLowerCase() === 'true') : true;
      const pmaBtn = document.getElementById('spine-toggle-pma');
      if (pmaBtn) pmaBtn.classList.toggle('active', this.pmaEnabled);
      this.skeletonRenderer.premultipliedAlpha = this.pmaEnabled;

      if (this.currentTexture) {
        try { this.currentTexture.dispose(); } catch (_) {}
        this.currentTexture = null;
      }

      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      const texture = new spine.webgl.GLTexture(gl, img);
      this.currentTexture = texture;

      const spineAtlas = new spine.TextureAtlas(atlasText, () => texture);
      const atlasLoader = new spine.AtlasAttachmentLoader(spineAtlas);

      let skeletonData;
      if (format === 'skel') {
        const binary = new spine.SkeletonBinary(atlasLoader);
        binary.scale = 1.0;
        skeletonData = binary.readSkeletonData(dataPayload);
      } else {
        const jsonReader = new spine.SkeletonJson(atlasLoader);
        jsonReader.scale = 1.0;
        skeletonData = jsonReader.readSkeletonData(dataPayload);
      }

      this.skeleton = new spine.Skeleton(skeletonData);
      this.skeleton.setToSetupPose();
      this.skeleton.x = 0;
      this.skeleton.y = 0;

      const skins = skeletonData.skins || [];
      if (skeletonData.defaultSkin) this.skeleton.setSkin(skeletonData.defaultSkin);
      else if (skins.length > 0) this.skeleton.setSkin(skins[0]);
      this.skeleton.setSlotsToSetupPose();
      this.skeleton.updateWorldTransform();

      const stateData = new spine.AnimationStateData(skeletonData);
      stateData.defaultMix = 0.16;
      this.animationState = new spine.AnimationState(stateData);

      if (this.hudBonesEl) this.hudBonesEl.textContent = `BONES: ${skeletonData.bones.length}`;
      if (this.hudSlotsEl) this.hudSlotsEl.textContent = `SLOTS: ${skeletonData.slots.length}`;

      this.renderAnimationPills(skeletonData.animations);
      this.renderSkinPills(skins);

      const anims = skeletonData.animations || [];
      if (anims.length > 0) {
        const preferred = anims.find((a) => /^idle/i.test(a.name))
          || anims.find((a) => /move all|open|animation/i.test(a.name))
          || anims[0];
        this.playAnimation(preferred.name, true);
      } else {
        this.resizeCanvas(true);
      }

      this.isPlaying = true;
      if (this.playBtn) this.playBtn.textContent = '❚❚';
      this.setLoading(false);
    }

    renderAnimationPills(animations) {
      if (!this.animPillsEl) return;
      if (!animations || animations.length === 0) {
        this.animPillsEl.innerHTML = `<span style="font-size:12px;color:var(--text-muted)">默认静态姿态</span>`;
        return;
      }
      this.animPillsEl.innerHTML = animations.map((a) => `
        <button type="button" class="anim-pill" data-anim="${a.name.replace(/"/g, '&quot;')}">${a.name}</button>
      `).join('');
      this.animPillsEl.querySelectorAll('.anim-pill').forEach((btn) => {
        btn.addEventListener('click', () => this.playAnimation(btn.dataset.anim, false));
      });
    }

    renderSkinPills(skins) {
      if (!this.skinGroupEl || !this.skinPillsEl) return;
      if (!skins || skins.length <= 1) {
        this.skinGroupEl.hidden = true;
        return;
      }
      this.skinGroupEl.hidden = false;
      const activeSkin = this.skeleton?.skin?.name || skins[0].name;
      this.skinPillsEl.innerHTML = skins.map((s) => `
        <button type="button" class="anim-pill ${s.name === activeSkin ? 'active' : ''}" data-skin="${s.name.replace(/"/g, '&quot;')}">${s.name}</button>
      `).join('');
      this.skinPillsEl.querySelectorAll('.anim-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!this.skeleton) return;
          this.skeleton.setSkinByName(btn.dataset.skin);
          this.skeleton.setSlotsToSetupPose();
          this.animationState?.apply(this.skeleton);
          this.skeleton.updateWorldTransform();
          this.skinPillsEl.querySelectorAll('.anim-pill').forEach((b) => b.classList.toggle('active', b === btn));
          this.fitCameraToSkeleton();
        });
      });
    }

    playAnimation(animName, shouldRefit) {
      if (!this.animationState || !this.skeleton) return;
      this.skeleton.setToSetupPose();
      this.animationState.clearTracks();
      this.animationState.setAnimation(0, animName, this.isLooping);
      this.animationState.apply(this.skeleton);
      this.skeleton.updateWorldTransform();

      this.animPillsEl?.querySelectorAll('.anim-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.anim === animName);
      });
      this.isPlaying = true;
      if (this.playBtn) this.playBtn.textContent = '❚❚';
      if (shouldRefit) this.resizeCanvas(true);
    }

    resizeCanvas(refit) {
      if (!this.canvas || !this.canvasWrap) return;
      const rect = this.canvasWrap.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(rect.width * dpr);
      const h = Math.floor(rect.height * dpr);

      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
      }
      if (this.debugCanvas && (this.debugCanvas.width !== w || this.debugCanvas.height !== h)) {
        this.debugCanvas.width = w;
        this.debugCanvas.height = h;
      }
      if (refit && this.skeleton) this.fitCameraToSkeleton();
    }

    fitCameraToSkeleton() {
      if (!this.skeleton || !this.canvas.width || !this.canvas.height) return;

      const offset = new spine.Vector2();
      const size = new spine.Vector2();
      const temp = [];
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

      const track = this.animationState?.tracks[0];
      const anim = track?.animation;
      const savedTime = track ? track.trackTime : 0;
      const sampleCount = anim && anim.duration > 0 ? 7 : 1;

      for (let i = 0; i < sampleCount; i++) {
        if (track && anim && anim.duration > 0) {
          track.trackTime = (anim.duration * i) / sampleCount;
          this.skeleton.setToSetupPose();
          this.animationState.apply(this.skeleton);
        }
        this.skeleton.updateWorldTransform();
        this.skeleton.getBounds(offset, size, temp);
        if (Number.isFinite(offset.x) && Number.isFinite(size.x) && size.x > 1 && size.y > 1) {
          minX = Math.min(minX, offset.x);
          minY = Math.min(minY, offset.y);
          maxX = Math.max(maxX, offset.x + size.x);
          maxY = Math.max(maxY, offset.y + size.y);
        }
      }

      if (track) {
        track.trackTime = savedTime;
        this.skeleton.setToSetupPose();
        this.animationState.apply(this.skeleton);
        this.skeleton.updateWorldTransform();
      }

      if (!Number.isFinite(minX) || maxX <= minX || maxY <= minY) {
        const sw = this.skeleton.data.width || 420;
        const sh = this.skeleton.data.height || 420;
        const sx = this.skeleton.data.x || -sw / 2;
        const sy = this.skeleton.data.y || -sh / 2;
        minX = sx; minY = sy; maxX = sx + sw; maxY = sy + sh;
      }

      const bw = Math.max(maxX - minX, 80);
      const bh = Math.max(maxY - minY, 80);
      const cx = (minX + maxX) * 0.5;
      const cy = (minY + maxY) * 0.5;

      const zoom = Math.min((this.canvas.width * 0.68) / bw, (this.canvas.height * 0.68) / bh);
      this.baseCamX = cx;
      this.baseCamY = cy;
      this.baseZoom = Math.max(0.08, Math.min(zoom, 4.5));
      this.camX = this.baseCamX;
      this.camY = this.baseCamY;
      this.camZoom = this.baseZoom;
      this.updateZoomHud();
    }

    adjustZoom(factor) {
      this.camZoom = Math.max(0.05, Math.min(this.camZoom * factor, 12));
      this.updateZoomHud();
    }

    updateZoomHud() {
      if (!this.hudZoomEl) return;
      const pct = this.baseZoom > 0 ? Math.round((this.camZoom / this.baseZoom) * 100) : 100;
      this.hudZoomEl.textContent = `ZOOM: ${pct}%`;
    }

    updateHeaderMeta(rig) {
      if (this.activeCodeEl) this.activeCodeEl.textContent = rig.code;
      if (this.activeCatEl) this.activeCatEl.textContent = CAT_LABELS[rig.category] || rig.category;
      if (this.activeFmtEl) this.activeFmtEl.textContent = `🔒 VAULT · SPINE 3.8`;
      if (this.activeTitleEl) this.activeTitleEl.textContent = rig.name;
      if (this.activeDescEl) this.activeDescEl.textContent = rig.desc;
    }

    highlightActiveInList(rigId) {
      this.rigListEl?.querySelectorAll('.spine-rig-item').forEach((el) => {
        const isActive = el.dataset.rigId === rigId;
        el.classList.toggle('active', isActive);
        el.setAttribute('aria-selected', String(isActive));
      });
    }

    drawBonesOverlay(w, h) {
      if (!this.debugCtx || !this.skeleton) return;
      const ctx = this.debugCtx;
      ctx.clearRect(0, 0, w, h);
      if (!this.showBones) return;

      const toScreenX = (wx) => (wx - this.camX) * this.camZoom + w / 2;
      const toScreenY = (wy) => h / 2 - (wy - this.camY) * this.camZoom;

      ctx.save();
      ctx.lineWidth = 2;
      const bones = this.skeleton.bones;
      for (let i = 0; i < bones.length; i++) {
        const b = bones[i];
        const x0 = toScreenX(b.worldX);
        const y0 = toScreenY(b.worldY);

        if (b.parent) {
          ctx.strokeStyle = 'rgba(255, 46, 136, 0.55)';
          ctx.beginPath();
          ctx.moveTo(toScreenX(b.parent.worldX), toScreenY(b.parent.worldY));
          ctx.lineTo(x0, y0);
          ctx.stroke();
        }
        if (b.data.length > 0) {
          ctx.strokeStyle = '#FFD026';
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(toScreenX(b.worldX + b.data.length * b.a), toScreenY(b.worldY + b.data.length * b.c));
          ctx.stroke();
        }
        ctx.fillStyle = '#22D3EE';
        ctx.beginPath();
        ctx.arc(x0, y0, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    renderLoop(now) {
      requestAnimationFrame((ts) => this.renderLoop(ts));
      const rawDelta = Math.min((now - this.lastFrameTime) / 1000, 0.08);
      this.lastFrameTime = now;

      if (!this.isVisibleInViewport || !this.gl) return;

      this.resizeCanvas(false);
      const gl = this.gl;
      const w = this.canvas.width;
      const h = this.canvas.height;
      if (w === 0 || h === 0) return;

      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (!this.skeleton || !this.animationState) return;

      const track = this.animationState.tracks[0];
      if (!this.isScrubbing && this.isPlaying) {
        this.animationState.update(rawDelta * this.speed);
      }

      this.animationState.apply(this.skeleton);
      this.skeleton.updateWorldTransform();

      if (track && track.animation) {
        const dur = track.animation.duration || 0;
        const cur = dur > 0 ? (track.loop ? (track.trackTime % dur) : Math.min(track.trackTime, dur)) : 0;
        if (!this.isScrubbing && this.scrubber && dur > 0) {
          this.scrubber.value = Math.round((cur / dur) * 1000);
        }
        if (this.timeReadout) {
          this.timeReadout.textContent = `${cur.toFixed(2)}s / ${dur.toFixed(2)}s`;
        }
      }

      this.shader.bind();
      this.mvp.ortho2d(
        this.camX - w / 2 / this.camZoom,
        this.camY - h / 2 / this.camZoom,
        w / this.camZoom,
        h / this.camZoom
      );
      this.shader.setUniform4x4f(spine.webgl.Shader.MVP_MATRIX, this.mvp.values);
      this.shader.setUniformi(spine.webgl.Shader.SAMPLER, 0);

      this.skeletonRenderer.premultipliedAlpha = this.pmaEnabled;
      this.batcher.begin(this.shader);
      this.skeletonRenderer.draw(this.batcher, this.skeleton);
      this.batcher.end();
      this.shader.unbind();

      this.drawBonesOverlay(w, h);
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.spineStudio = new ProtectedSpineStudio();
  });
})();
