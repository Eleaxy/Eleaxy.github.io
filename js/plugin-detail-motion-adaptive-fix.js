(() => {
  const api = window.ResourceArchivePluginDetail;
  if (!api || typeof api.registerRenderer !== 'function') return;

  const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const assetSrc = (id, file) => `/assets/plugins/${id}/${file}`;

  function renderPills(pills) {
    return (pills || []).map(txt => {
      const cls = txt.startsWith('左：')
        ? 'r020-pill-bad'
        : (txt.startsWith('右：') || txt.includes('全适配') || txt.includes('正常') ? 'r020-pill-good' : '');
      return `<span class="r020-pill ${cls}">${esc(txt)}</span>`;
    }).join('');
  }

  function render(detail) {
    const sc = detail.showcase;
    const id = detail.id;
    const article = document.createElement('article');
    article.className = 'plugin-detail plugin-detail-r020';
    article.dataset.pluginDetail = id;

    const heroUrl = assetSrc(id, sc.hero.file);
    const lineupUrl = assetSrc(id, sc.lineup.file);

    const gifHtml = sc.gifs.map(c => {
      const u = assetSrc(id, c.file);
      return `
        <article class="r020-card">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(u)}" data-zoom-caption="${esc(c.title + ' · ' + c.alt)}">
            <img src="${esc(u)}" alt="${esc(c.alt)}" loading="lazy" decoding="async">
            <span class="r020-zoom-chip">动图 · 点击放大</span>
          </button>
          <div class="r020-card-body">
            <div class="r020-pills">${renderPills(c.pills)}</div>
            <h3>${esc(c.title)}</h3>
            <p>${c.desc}</p>
          </div>
        </article>`;
    }).join('');

    const closeupHtml = sc.closeups.map(c => {
      const u = assetSrc(id, c.file);
      return `
        <article class="r020-card" data-closeup-cat="${esc(c.cat)}">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(u)}" data-zoom-caption="${esc(c.title + ' · ' + c.alt)}">
            <img src="${esc(u)}" alt="${esc(c.alt)}" loading="lazy" decoding="async">
            <span class="r020-zoom-chip">点击放大</span>
          </button>
          <div class="r020-card-body">
            <div class="r020-pills">${renderPills(c.pills)}</div>
            <h3>${esc(c.title)}</h3>
            <p>${c.desc}</p>
          </div>
        </article>`;
    }).join('');

    const modelsHtml = sc.models.map(m => {
      const u = assetSrc(id, m.file);
      const lis = (m.bullets || []).map(b => `<li>${esc(b)}</li>`).join('');
      return `
        <article class="r020-model-col">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(u)}" data-zoom-caption="${esc(m.name + ' (' + m.height + ') · ' + m.alt)}">
            <img src="${esc(u)}" alt="${esc(m.alt)}" loading="lazy" decoding="async">
          </button>
          <div class="r020-model-info">
            <div class="r020-model-head">
              <h3>${esc(m.name)}</h3>
              <span class="r020-model-height">${esc(m.height)}</span>
            </div>
            <ul>${lis}</ul>
          </div>
        </article>`;
    }).join('');

    const tHead = (sc.table.headers || []).map(h => `<th>${esc(h)}</th>`).join('');
    const tBody = (sc.table.rows || []).map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('');

    const algoHtml = sc.algorithms.map(a => `
      <article class="r020-algo-cell">
        <p class="r020-algo-eyebrow">${esc(a.label)}</p>
        <h3>${esc(a.title)}</h3>
        <p>${a.desc}</p>
      </article>`).join('');

    const roadmapHtml = sc.roadmap.map(r => `
      <article class="r020-roadmap-row">
        <span class="r020-roadmap-num">${esc(r.num)}</span>
        <div class="r020-roadmap-title">
          <h3>${esc(r.title)}</h3>
          ${r.tag ? `<span class="r020-roadmap-tag">${esc(r.tag)}</span>` : ''}
        </div>
        <p class="r020-roadmap-desc">${r.desc}</p>
      </article>`).join('');

    const mailHref = `mailto:${encodeURIComponent(sc.contact.email)}?subject=${encodeURIComponent('动作自适应修复插件 v1.0 获取咨询')}`;

    article.innerHTML = `
      <header class="r020-hero">
        <div class="r020-hero-copy">
          <p class="eyebrow">PLUGIN RECORD · BLENDER 4.2+ / 5.X · V1.0</p>
          <h1 data-transition-plugin-title="${esc(id)}" style="view-transition-name: plugin-title-motion-adaptive-fix;">${esc(detail.identity.name)}</h1>
          <p class="r020-hero-sub">把跨角色穿模的动作，自动修到直接能出片</p>
          <p class="lede">
            把现成 VMD 动作套到不同身高、不同胸围、不同鞋跟的角色身上，常常一整段都在脚陷进地下、滑步、跪姿悬空、手臂插进胸口或耳朵里。只需选好角色、动作和鞋型，全自动算完并直接挂回 Blender 模型。
          </p>
          <div class="r020-hero-meta">
            <span>RELEASE: v1.0</span>
            <span>COMPATIBILITY: Blender 4.2+ / 5.x</span>
            <span>4 REAL RIGS VERIFIED</span>
          </div>
          <div class="r020-price-cta" aria-label="价格与获取">
            <div class="r020-price-info">
              <span class="r020-price-value">${esc(sc.price)}</span>
              <span class="r020-price-unit">${esc(sc.priceUnit)}</span>
            </div>
            <button type="button" class="r020-price-btn" data-open-contact>想要 · 联系获取 →</button>
          </div>
          <div class="r020-hero-actions">
            <button type="button" class="button-secondary" data-jump="#r020-gifs"><span class="pixel-button-label">看动态对比 GIF</span></button>
            <button type="button" class="button-secondary" data-jump="#r020-closeups"><span class="pixel-button-label">穿模局部特写</span></button>
            <button type="button" class="button-secondary" data-jump="#r020-models"><span class="pixel-button-label">4 位测试角色</span></button>
          </div>
        </div>
        <div class="r020-hero-art">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(heroUrl)}" data-zoom-caption="${esc(sc.hero.alt)}">
            <img src="${esc(heroUrl)}" alt="${esc(sc.hero.alt)}">
            <span class="r020-zoom-chip">点击放大</span>
          </button>
          <div class="r020-hero-caption">
            <span>${esc(sc.hero.leftCaption)}</span>
            <span>${esc(sc.hero.rightCaption)}</span>
          </div>
        </div>
      </header>

      <div class="r020-steps" aria-label="三步使用流程">
        <div class="r020-step"><span class="r020-step-num">STEP 01</span><h3>选模型</h3><p>吸管直接点角色，高矮胖瘦、异轴骨架自动认。</p></div>
        <div class="r020-step"><span class="r020-step-num">STEP 02</span><h3>选动作与鞋型</h3><p>赤脚 / 高跟 / 皮鞋 / 运动鞋，T / A / DIVA 姿态直选。</p></div>
        <div class="r020-step"><span class="r020-step-num">STEP 03</span><h3>自动修完回载</h3><p>修完自动套回当前模型，全程控制台看进度。</p></div>
      </div>

      <section id="r020-gifs" class="plugin-detail-section">
        <p class="eyebrow">01 · ANIMATED BEFORE / AFTER</p>
        <h2>动起来看最直观：滑步、浮空、跪姿与穿模实时对比</h2>
        <p class="r020-section-intro">静态截图看不清脚底打滑和动态穿模——下面四组全部是真实 Blender 渲染导出的同步循环动图（左侧原始动作 vs 右侧修复版），点击任意画面可全屏放大观察。</p>
        <div class="r020-media-grid">${gifHtml}</div>
      </section>

      <section id="r020-closeups" class="plugin-detail-section">
        <p class="eyebrow">02 · CLOSE-UP COMPARISONS</p>
        <h2>哪里穿模就放大看哪里：各类常见问题实拍对照</h2>
        <p class="r020-section-intro">每一张图都是同一帧的左右对比——左边是直接套原始 VMD 出的毛病，右边是 v1.0 修完后的样子。可按部位筛选查看。</p>
        <div class="r020-filter-bar" role="group" aria-label="按部位筛选特写">
          <button type="button" class="plugin-category-button" data-filter="all" aria-pressed="true">全部对照 (8)</button>
          <button type="button" class="plugin-category-button" data-filter="lower" aria-pressed="false">脚穿地 · 跪姿 · 四种鞋 (4)</button>
          <button type="button" class="plugin-category-button" data-filter="upper" aria-pressed="false">穿胸 · 尖耳 · 胸压大腿 · 姿态 (4)</button>
        </div>
        <div class="r020-media-grid" data-closeups-grid>${closeupHtml}</div>
      </section>

      <section id="r020-models" class="plugin-detail-section">
        <p class="eyebrow">03 · REAL VISUAL BODY DIFFERENCES</p>
        <h2>四个真实测试角色的体型差距一眼看见</h2>
        <p class="r020-section-intro">把不同体型的模型并排站在一起最直观——下面四个角色身高相差超过 23 厘米，覆盖高挑细高跟御姐、丰满高模尖耳、极限超大胸赤脚精灵与平肩长靴少女，全部用同一套 v1.0 流程零调参跑通。</p>
        <div class="r020-lineup-wrap">
          <button type="button" class="r020-figure-btn" data-zoom-src="${esc(lineupUrl)}" data-zoom-caption="四个真实测试角色按实际身高站立同框对比：182cm OC 干净、174cm 雷米埃尔、160cm 金狮、159cm 流萤">
            <img src="${esc(lineupUrl)}" alt="${esc(sc.lineup.alt)}" loading="lazy" decoding="async">
            <span class="r020-zoom-chip">点击放大看 4 人同框</span>
          </button>
          <div class="r020-lineup-caption">
            <span>同一条地平线，严格按真实身高同框：身高、肩宽、胸围、鞋跟与长靴差异一目了然。</span>
            <span style="font-family:'Geist Mono',monospace;font-size:.75rem;">4 RIGS · ZERO MANUAL TUNING</span>
          </div>
        </div>
        <div class="r020-models-grid">${modelsHtml}</div>
        <div class="table-region">
          <h2>四个测试角色的体型与骨架差异速查</h2>
          <table><thead><tr>${tHead}</tr></thead><tbody>${tBody}</tbody></table>
        </div>
      </section>

      <section id="r020-algorithms" class="plugin-detail-section">
        <p class="eyebrow">04 · HOW IT WORKS</p>
        <h2>v1.0 核心算法拆解</h2>
        <p class="r020-section-intro">不靠生硬的「统一抬手几度 / 统一垫高几厘米」，而是让程序真正「看见」模型的每一寸皮肤、鞋底和骨骼朝向后再做物理级微调。</p>
        <div class="r020-algo-grid">${algoHtml}</div>
      </section>

      <section id="r020-roadmap" class="plugin-detail-section">
        <p class="eyebrow">05 · COMING IN V1.1</p>
        <h2>v1.1 接下来要做的五件事</h2>
        <p class="r020-section-intro">v1.0 先把「各种体型都能修干净、不穿模」彻底做透；v1.1 将集中精力做架构提速、细微动作手感打磨、物理层软体自动避穿、复杂地面动作支持与更多骨架兼容。</p>
        <div class="r020-roadmap-list">${roadmapHtml}</div>
      </section>

      <div class="r020-contact-backdrop" data-contact-modal role="dialog" aria-modal="true" aria-labelledby="r020-contact-title" hidden>
        <div class="r020-contact-card">
          <div class="r020-contact-head">
            <p class="r020-contact-eyebrow">ACQUIRE · ${esc(sc.price)} RMB</p>
            <button type="button" class="r020-contact-x" data-close-contact aria-label="关闭联系方式弹窗">×</button>
          </div>
          <h2 id="r020-contact-title">联系获取「动作自适应修复插件」v1.0</h2>
          <p class="r020-contact-sub">定价 <strong>${esc(sc.price)} RMB</strong>。请通过以下任意方式联系（建议备注「动作自适应修复插件」）：</p>
          <div class="r020-contact-rows">
            <div class="r020-contact-row">
              <div><span class="r020-contact-row-label">QQ</span><span class="r020-contact-row-val">${esc(sc.contact.qq)}</span></div>
              <div class="r020-contact-btns"><button type="button" class="r020-mini-btn r020-mini-btn-primary" data-copy-text="${esc(sc.contact.qq)}" data-copy-label="QQ 号">复制 QQ</button></div>
            </div>
            <div class="r020-contact-row">
              <div><span class="r020-contact-row-label">Email</span><span class="r020-contact-row-val">${esc(sc.contact.email)}</span></div>
              <div class="r020-contact-btns">
                <a class="r020-mini-btn r020-mini-btn-primary" href="${esc(mailHref)}">发送邮件</a>
                <button type="button" class="r020-mini-btn" data-copy-text="${esc(sc.contact.email)}" data-copy-label="邮箱地址">复制邮箱</button>
              </div>
            </div>
          </div>
          <p class="r020-copy-toast" data-copy-toast role="status" aria-live="polite"></p>
        </div>
      </div>
    `;
    return article;
  }

  function hydrate(root) {
    const zoomButtons = [...root.querySelectorAll('[data-zoom-src]')];
    const contactModal = root.querySelector('[data-contact-modal]');
    const copyToast = root.querySelector('[data-copy-toast]');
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
        const label = copyBtn.dataset.copyLabel || '内容';
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(val)
            .then(() => { if (copyToast) copyToast.textContent = `已复制${label}：${val}`; })
            .catch(() => { if (copyToast) copyToast.textContent = `${label}：${val}`; });
        } else if (copyToast) {
          copyToast.textContent = `${label}：${val}`;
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
