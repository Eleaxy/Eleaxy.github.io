(() => {
  const api = window.ResourceArchivePluginDetail;
  if (!api || typeof api.registerRenderer !== 'function') return;

  const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const assetSrc = (id, file) => `/assets/plugins/${id}/${file}`;

  const UI = {
    zh: {
      eyebrow: 'PLUGIN RECORD · BLENDER 4.2+ / 5.X · V1.0',
      title: '动作自适应修复插件',
      sub: '把跨角色穿模的动作，自动修到直接能出片',
      lede: '把现成 VMD 动作套到不同身高、不同胸围、不同鞋跟的角色身上，常常一整段都在脚陷进地下、滑步、跪姿悬空、手臂插进胸口或耳朵里。只需选好角色、动作和鞋型，全自动算完并直接挂回 Blender 模型。',
      acquireBtn: '想要 · 联系获取 →',
      btnGifs: '看动态对比 GIF',
      btnCloseups: '穿模局部特写',
      btnModels: '4 位测试角色',
      zoomChip: '点击放大',
      gifZoomChip: '动图 · 点击放大',
      steps: [
        ['STEP 01', '选模型', '吸管直接点角色，高矮胖瘦、异轴骨架自动认。'],
        ['STEP 02', '选动作与鞋型', '赤脚 / 高跟 / 皮鞋 / 运动鞋，T / A / DIVA 姿态直选。'],
        ['STEP 03', '自动修完回载', '修完自动套回当前模型，全程控制台看进度。'],
      ],
      sec1Title: '动起来看最直观：滑步、浮空、跪姿与穿模实时对比',
      sec1Intro: '静态截图看不清脚底打滑和动态穿模——下面四组全部是真实 Blender 渲染导出的同步循环动图（左侧原始动作 vs 右侧修复版），点击任意画面可全屏放大观察。',
      sec2Title: '哪里穿模就放大看哪里：各类常见问题实拍对照',
      sec2Intro: '每一张图都是同一帧的左右对比——左边是直接套原始 VMD 出的毛病，右边是 v1.0 修完后的样子。可按部位筛选查看。',
      filterAll: '全部对照 (8)',
      filterLower: '脚穿地 · 跪姿 · 四种鞋 (4)',
      filterUpper: '穿胸 · 尖耳 · 胸压大腿 · 姿态 (4)',
      sec3Title: '四个真实测试角色的体型差距一眼看见',
      sec3Intro: '把不同体型的模型并排站在一起最直观——下面四个角色身高相差超过 23 厘米，覆盖高挑细高跟御姐、丰满高模尖耳、极限超大胸赤脚精灵与平肩长靴少女，全部用同一套 v1.0 流程零调参跑通。',
      lineupChip: '点击放大看 4 人同框',
      lineupCaption: '同一条地平线，严格按真实身高同框：身高、肩宽、胸围、鞋跟与长靴差异一目了然。',
      tableTitle: '四个测试角色的体型与骨架差异速查',
      sec4Title: 'v1.0 核心算法拆解',
      sec4Intro: '不靠生硬的「统一抬手几度 / 统一垫高几厘米」，而是让程序真正「看见」模型的每一寸皮肤、鞋底和骨骼朝向后再做物理级微调。',
      sec5Title: 'v1.1 接下来要做的五件事',
      sec5Intro: 'v1.0 先把「各种体型都能修干净、不穿模」彻底做透；v1.1 将集中精力做架构提速、细微动作手感打磨、物理层软体自动避穿、复杂地面动作支持与更多骨架兼容。',
      modalTitle: '联系获取「动作自适应修复插件」v1.0',
      modalSub: '定价 <strong>¥200 RMB</strong>。请通过以下任意方式联系（建议备注「动作自适应修复插件」）：',
      copyQQ: '复制 QQ',
      sendMail: '发送邮件',
      copyMail: '复制邮箱',
      mailSubject: '动作自适应修复插件 v1.0 获取咨询',
      copiedPrefix: '已复制',
      qqLabel: 'QQ 号',
      mailLabel: '邮箱地址',
    },
    en: {
      eyebrow: 'PLUGIN RECORD · BLENDER 4.2+ / 5.X · V1.0',
      title: 'Motion Adaptive Fix',
      sub: 'Automatically fix cross-character VMD motion clipping to production quality',
      lede: 'Applying existing VMD motions to rigs with different heights, bust sizes, or heel heights often causes floor-sinking feet, sliding strides, hovering knees, and arms slicing through the chest or elf ears. Simply pick the rig, motion, and footwear mode—the solver repairs and reloads the action back into Blender automatically.',
      acquireBtn: 'Get Add-on · Contact →',
      btnGifs: 'Animated Comparisons',
      btnCloseups: 'Close-Up Proof',
      btnModels: '4 Test Characters',
      zoomChip: 'Click to zoom',
      gifZoomChip: 'Loop · Click to zoom',
      steps: [
        ['STEP 01', 'Pick Character', 'Select your rig with the eyedropper—body proportions and non-standard axes are detected automatically.'],
        ['STEP 02', 'Choose Motion & Footwear', 'Select Barefoot / Heels / Dress Shoes / Sneakers and T / A / Project DIVA rest pose.'],
        ['STEP 03', 'Auto-Solve & Reload', 'Repaired motion reloads directly onto your active rig with live console progress.'],
      ],
      sec1Title: 'Animated Before / After: Slide, Hover, Kneel & Clipping',
      sec1Intro: 'Static frames miss foot sliding and dynamic clipping—these four synchronized loops are rendered directly from Blender (Original VMD on the left vs. Fixed on the right). Click any clip to inspect full-screen.',
      sec2Title: 'Close-Up Comparisons: Every Common Artifact Inspected',
      sec2Intro: 'Each frame compares the exact same pose side by side—raw VMD on the left, v1.0 repaired result on the right. Filter by body region below.',
      filterAll: 'All Comparisons (8)',
      filterLower: 'Foot Sink · Kneel · Footwear (4)',
      filterUpper: 'Bust · Elf Ears · Squat · Pose (4)',
      sec3Title: 'Real Body Proportions Across Four Test Rigs',
      sec3Intro: 'Standing all four test characters side by side on the same horizon reveals over 23 cm of height difference—spanning tall stilettos, curvy high-poly, extreme-bust barefoot elf, and flat-shoulder tall boots—all solved with zero manual tuning.',
      lineupChip: 'Click to inspect 4-rig lineup',
      lineupCaption: 'Same ground line at true scale: height, shoulder width, bust volume, heels, and boots at a glance.',
      tableTitle: 'Body & Rig Differences Quick Reference',
      sec4Title: 'Core Algorithms in v1.0',
      sec4Intro: 'Instead of rigid global offsets, the solver inspects every millimeter of your deformed skin mesh, shoe soles, and bone hinge axes before making physics-guided corrections.',
      sec5Title: 'Five Priorities Coming in v1.1',
      sec5Intro: 'v1.0 focuses on clean, zero-clipping results across extreme body types; v1.1 targets an 8–10× GPU speedup, softer landing feel, physics-layer soft-body repair, complex floorwork, and wider rig ecosystems.',
      modalTitle: 'Acquire Motion Adaptive Fix v1.0',
      modalSub: 'Price: <strong>¥200 RMB</strong>. Reach out via QQ or Email below (please mention "Motion Adaptive Fix"):',
      copyQQ: 'Copy QQ',
      sendMail: 'Send Email',
      copyMail: 'Copy Email',
      mailSubject: 'Motion Adaptive Fix v1.0 Inquiry',
      copiedPrefix: 'Copied ',
      qqLabel: 'QQ',
      mailLabel: 'Email',
    },
  };

  const loc = (val, lang) => (val && typeof val === 'object') ? (val[lang] || val.en || val.zh || '') : (val || '');

  function renderPills(pills, lang) {
    return (pills || []).map((txt, idx) => {
      const cls = idx === 0 && (txt.startsWith('左：') || txt.startsWith('Left:'))
        ? 'r020-pill-bad'
        : (idx === 1 ? 'r020-pill-good' : '');
      return `<span class="r020-pill ${cls}">${esc(txt)}</span>`;
    }).join('');
  }

  function render(detail, options = {}) {
    const lang = (options.language || window.resourceArchiveI18n?.language || 'en') === 'zh' ? 'zh' : 'en';
    const ui = UI[lang];
    const sc = detail.showcase;
    const id = detail.id;
    const article = document.createElement('article');
    article.className = 'plugin-detail plugin-detail-r020';
    article.dataset.pluginDetail = id;
    article.dataset.r020Lang = lang;

    const heroUrl = assetSrc(id, sc.hero.file);
    const lineupUrl = assetSrc(id, sc.lineup.file);

    const gifHtml = sc.gifs.map(c => {
      const u = assetSrc(id, c.file);
      const t = loc(c.title, lang);
      return `
        <article class="r020-card">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(u)}" data-zoom-caption="${esc(t)}">
            <img src="${esc(u)}" alt="${esc(t)}" loading="lazy" decoding="async">
            <span class="r020-zoom-chip">${esc(ui.gifZoomChip)}</span>
          </button>
          <div class="r020-card-body">
            <div class="r020-pills">${renderPills(loc(c.pills, lang), lang)}</div>
            <h3>${esc(t)}</h3>
            <p>${loc(c.desc, lang)}</p>
          </div>
        </article>`;
    }).join('');

    const closeupHtml = sc.closeups.map(c => {
      const u = assetSrc(id, c.file);
      const t = loc(c.title, lang);
      return `
        <article class="r020-card" data-closeup-cat="${esc(c.cat)}">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(u)}" data-zoom-caption="${esc(t)}">
            <img src="${esc(u)}" alt="${esc(t)}" loading="lazy" decoding="async">
            <span class="r020-zoom-chip">${esc(ui.zoomChip)}</span>
          </button>
          <div class="r020-card-body">
            <div class="r020-pills">${renderPills(loc(c.pills, lang), lang)}</div>
            <h3>${esc(t)}</h3>
            <p>${loc(c.desc, lang)}</p>
          </div>
        </article>`;
    }).join('');

    const modelsHtml = sc.models.map(m => {
      const u = assetSrc(id, m.file);
      const nm = loc(m.name, lang);
      const lis = (loc(m.bullets, lang) || []).map(b => `<li>${esc(b)}</li>`).join('');
      return `
        <article class="r020-model-col">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(u)}" data-zoom-caption="${esc(nm + ' · ' + m.height)}">
            <img src="${esc(u)}" alt="${esc(nm)}" loading="lazy" decoding="async">
          </button>
          <div class="r020-model-info">
            <div class="r020-model-head">
              <h3>${esc(nm)}</h3>
              <span class="r020-model-height">${esc(m.height)}</span>
            </div>
            <ul>${lis}</ul>
          </div>
        </article>`;
    }).join('');

    const tHead = (loc(sc.table.headers, lang) || []).map(h => `<th>${esc(h)}</th>`).join('');
    const tBody = (loc(sc.table.rows, lang) || []).map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');

    const algoHtml = sc.algorithms.map(a => `
      <article class="r020-algo-cell">
        <p class="r020-algo-eyebrow">${esc(loc(a.label, lang))}</p>
        <h3>${esc(loc(a.title, lang))}</h3>
        <p>${loc(a.desc, lang)}</p>
      </article>`).join('');

    const roadmapHtml = sc.roadmap.map(r => `
      <article class="r020-roadmap-row">
        <span class="r020-roadmap-num">${esc(r.num)}</span>
        <div class="r020-roadmap-title">
          <h3>${esc(loc(r.title, lang))}</h3>
          <span class="r020-roadmap-tag">${esc(loc(r.tag, lang))}</span>
        </div>
        <p class="r020-roadmap-desc">${loc(r.desc, lang)}</p>
      </article>`).join('');

    const stepsHtml = ui.steps.map(([num, h, p]) =>
      `<div class="r020-step"><span class="r020-step-num">${esc(num)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`
    ).join('');

    const mailHref = `mailto:${encodeURIComponent(sc.contact.email)}?subject=${encodeURIComponent(ui.mailSubject)}`;

    article.innerHTML = `
      <header class="r020-hero">
        <div class="r020-hero-copy">
          <p class="eyebrow">${esc(ui.eyebrow)}</p>
          <h1 data-transition-plugin-title="${esc(id)}" style="view-transition-name: plugin-title-motion-adaptive-fix;">${esc(ui.title)}</h1>
          <p class="r020-hero-sub">${esc(ui.sub)}</p>
          <p class="lede">${esc(ui.lede)}</p>
          <div class="r020-hero-meta">
            <span>RELEASE: v1.0</span>
            <span>COMPATIBILITY: Blender 4.2+ / 5.x</span>
            <span>4 REAL RIGS VERIFIED</span>
          </div>
          <div class="r020-price-cta">
            <div class="r020-price-info">
              <span class="r020-price-value">${esc(sc.price)}</span>
              <span class="r020-price-unit">${esc(loc(sc.priceUnit, lang))}</span>
            </div>
            <button type="button" class="r020-price-btn" data-open-contact>${esc(ui.acquireBtn)}</button>
          </div>
          <div class="r020-hero-actions">
            <button type="button" class="button-secondary" data-jump="#r020-gifs"><span class="pixel-button-label">${esc(ui.btnGifs)}</span></button>
            <button type="button" class="button-secondary" data-jump="#r020-closeups"><span class="pixel-button-label">${esc(ui.btnCloseups)}</span></button>
            <button type="button" class="button-secondary" data-jump="#r020-models"><span class="pixel-button-label">${esc(ui.btnModels)}</span></button>
          </div>
        </div>
        <div class="r020-hero-art">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(heroUrl)}" data-zoom-caption="${esc(loc(sc.hero.alt, lang))}">
            <img src="${esc(heroUrl)}" alt="${esc(loc(sc.hero.alt, lang))}">
            <span class="r020-zoom-chip">${esc(ui.zoomChip)}</span>
          </button>
          <div class="r020-hero-caption">
            <span>${esc(loc(sc.hero.leftCaption, lang))}</span>
            <span>${esc(loc(sc.hero.rightCaption, lang))}</span>
          </div>
        </div>
      </header>

      <div class="r020-steps">${stepsHtml}</div>

      <section id="r020-gifs" class="plugin-detail-section">
        <p class="eyebrow">01 · ANIMATED BEFORE / AFTER</p>
        <h2>${esc(ui.sec1Title)}</h2>
        <p class="r020-section-intro">${esc(ui.sec1Intro)}</p>
        <div class="r020-media-grid">${gifHtml}</div>
      </section>

      <section id="r020-closeups" class="plugin-detail-section">
        <p class="eyebrow">02 · CLOSE-UP COMPARISONS</p>
        <h2>${esc(ui.sec2Title)}</h2>
        <p class="r020-section-intro">${esc(ui.sec2Intro)}</p>
        <div class="r020-filter-bar" role="group">
          <button type="button" class="plugin-category-button" data-filter="all" aria-pressed="true">${esc(ui.filterAll)}</button>
          <button type="button" class="plugin-category-button" data-filter="lower" aria-pressed="false">${esc(ui.filterLower)}</button>
          <button type="button" class="plugin-category-button" data-filter="upper" aria-pressed="false">${esc(ui.filterUpper)}</button>
        </div>
        <div class="r020-media-grid" data-closeups-grid>${closeupHtml}</div>
      </section>

      <section id="r020-models" class="plugin-detail-section">
        <p class="eyebrow">03 · REAL VISUAL BODY DIFFERENCES</p>
        <h2>${esc(ui.sec3Title)}</h2>
        <p class="r020-section-intro">${esc(ui.sec3Intro)}</p>
        <div class="r020-lineup-wrap">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(lineupUrl)}" data-zoom-caption="${esc(loc(sc.lineup.alt, lang))}">
            <img src="${esc(lineupUrl)}" alt="${esc(loc(sc.lineup.alt, lang))}" loading="lazy" decoding="async">
            <span class="r020-zoom-chip">${esc(ui.lineupChip)}</span>
          </button>
          <div class="r020-lineup-caption">
            <span>${esc(ui.lineupCaption)}</span>
            <span style="font-family:'Geist Mono',monospace;font-size:.75rem;">4 RIGS · ZERO MANUAL TUNING</span>
          </div>
        </div>
        <div class="r020-models-grid">${modelsHtml}</div>
        <div class="table-region">
          <h2>${esc(ui.tableTitle)}</h2>
          <table><thead><tr>${tHead}</tr></thead><tbody>${tBody}</tbody></table>
        </div>
      </section>

      <section id="r020-algorithms" class="plugin-detail-section">
        <p class="eyebrow">04 · HOW IT WORKS</p>
        <h2>${esc(ui.sec4Title)}</h2>
        <p class="r020-section-intro">${esc(ui.sec4Intro)}</p>
        <div class="r020-algo-grid">${algoHtml}</div>
      </section>

      <section id="r020-roadmap" class="plugin-detail-section">
        <p class="eyebrow">05 · COMING IN V1.1</p>
        <h2>${esc(ui.sec5Title)}</h2>
        <p class="r020-section-intro">${esc(ui.sec5Intro)}</p>
        <div class="r020-roadmap-list">${roadmapHtml}</div>
      </section>

      <div class="r020-contact-backdrop" data-contact-modal role="dialog" aria-modal="true" aria-labelledby="r020-contact-title" hidden>
        <div class="r020-contact-card">
          <div class="r020-contact-head">
            <p class="r020-contact-eyebrow">ACQUIRE · ${esc(sc.price)} RMB</p>
            <button type="button" class="r020-contact-x" data-close-contact aria-label="Close">×</button>
          </div>
          <h2 id="r020-contact-title">${esc(ui.modalTitle)}</h2>
          <p class="r020-contact-sub">${ui.modalSub}</p>
          <div class="r020-contact-rows">
            <div class="r020-contact-row">
              <div><span class="r020-contact-row-label">QQ</span><span class="r020-contact-row-val">${esc(sc.contact.qq)}</span></div>
              <div class="r020-contact-btns"><button type="button" class="r020-mini-btn r020-mini-btn-primary" data-copy-text="${esc(sc.contact.qq)}" data-copy-label="${esc(ui.qqLabel)}">${esc(ui.copyQQ)}</button></div>
            </div>
            <div class="r020-contact-row">
              <div><span class="r020-contact-row-label">Email</span><span class="r020-contact-row-val">${esc(sc.contact.email)}</span></div>
              <div class="r020-contact-btns">
                <a class="r020-mini-btn r020-mini-btn-primary" href="${esc(mailHref)}">${esc(ui.sendMail)}</a>
                <button type="button" class="r020-mini-btn" data-copy-text="${esc(sc.contact.email)}" data-copy-label="${esc(ui.mailLabel)}">${esc(ui.copyMail)}</button>
              </div>
            </div>
          </div>
          <p class="r020-copy-toast" data-copy-toast data-copied-prefix="${esc(ui.copiedPrefix)}" role="status" aria-live="polite"></p>
        </div>
      </div>
    `;
    return article;
  }

  function hydrate(root) {
    const zoomButtons = [...root.querySelectorAll('[data-zoom-src]')];
    const contactModal = root.querySelector('[data-contact-modal]');
    const copyToast = root.querySelector('[data-copy-toast]');
    const copiedPrefix = copyToast?.dataset.copiedPrefix || 'Copied ';
    let currentZoomIdx = -1;

    function closeLightbox() {
      document.getElementById('r020-lightbox')?.remove();
      currentZoomIdx = -1;
    }

    function openLightbox(idx) {
      if (!zoomButtons.length) return;
      currentZoomIdx = (idx + zoomButtons.length) % zoomButtons.length;
      const btn = zoomButtons[currentZoomIdx];
      const src = btn.dataset.zoomSrc;
      const cap = btn.dataset.zoomCaption || '';
      document.getElementById('r020-lightbox')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'r020-lightbox';
      overlay.className = 'r020-lightbox';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');

      const closeBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'r020-lightbox-close', textContent: '×' });
      const prevBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'r020-lightbox-nav r020-lightbox-prev', textContent: '‹' });
      const nextBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'r020-lightbox-nav r020-lightbox-next', textContent: '›' });
      const img = Object.assign(document.createElement('img'), { src, alt: cap });
      overlay.append(closeBtn, prevBtn, nextBtn, img);
      if (cap) {
        const capEl = Object.assign(document.createElement('div'), { className: 'r020-lightbox-caption', textContent: `${currentZoomIdx + 1} / ${zoomButtons.length} · ${cap}` });
        overlay.append(capEl);
      }
      document.body.append(overlay);
      closeBtn.addEventListener('click', closeLightbox);
      prevBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentZoomIdx - 1); });
      nextBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(currentZoomIdx + 1); });
      overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target === img) closeLightbox(); });
    }

    const onKey = (e) => {
      if (e.key === 'Escape' && contactModal && !contactModal.hidden) { contactModal.hidden = true; return; }
      if (currentZoomIdx === -1) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(currentZoomIdx - 1);
      else if (e.key === 'ArrowRight') openLightbox(currentZoomIdx + 1);
    };

    const onClick = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      if (target.closest('[data-open-contact]')) {
        if (copyToast) copyToast.textContent = '';
        if (contactModal) contactModal.hidden = false;
        return;
      }
      if (target.closest('[data-close-contact]') || target === contactModal) {
        if (contactModal) contactModal.hidden = true;
        return;
      }
      const copyBtn = target.closest('[data-copy-text]');
      if (copyBtn) {
        const val = copyBtn.dataset.copyText || '';
        const label = copyBtn.dataset.copyLabel || '';
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(val)
            .then(() => { if (copyToast) copyToast.textContent = `${copiedPrefix}${label}: ${val}`; })
            .catch(() => { if (copyToast) copyToast.textContent = `${label}: ${val}`; });
        } else if (copyToast) {
          copyToast.textContent = `${label}: ${val}`;
        }
        return;
      }
      const jump = target.closest('[data-jump]');
      if (jump) {
        const dest = root.querySelector(jump.dataset.jump);
        if (dest) dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const filter = target.closest('[data-filter]');
      if (filter) {
        const val = filter.dataset.filter;
        root.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === val)));
        root.querySelectorAll('[data-closeups-grid] [data-closeup-cat]').forEach(card => {
          card.hidden = (val !== 'all' && card.dataset.closeupCat !== val);
        });
        return;
      }
      const zoomBtn = target.closest('[data-zoom-src]');
      if (zoomBtn) openLightbox(zoomButtons.indexOf(zoomBtn));
    };

    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      root.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      closeLightbox();
    };
  }

  function prepareCriticalAssets(detail, { decodeImage }) {
    const hero = detail?.showcase?.hero?.file;
    if (!hero) return Promise.resolve();
    return decodeImage(assetSrc(detail.id, hero)).catch(() => undefined);
  }

  api.registerRenderer('motion-adaptive-fix', { render, hydrate, prepareCriticalAssets });
})();
