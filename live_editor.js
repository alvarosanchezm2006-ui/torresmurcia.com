// =========================================================================
// Torres Murcia CMS - Live Visual Front-End Editor (Edición en Vivo)
// =========================================================================

(function() {
  'use strict';

  let isAuth = false;
  let isEditing = true;
  let dirtyCount = 0;
  let activeImageTarget = null;
  let mediaList = [];

  // Check if admin is authenticated or URL has edit=1
  async function checkAuth() {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        if (data && data.authenticated) {
          isAuth = true;
          initLiveEditor(data.username || 'admin');
          return;
        }
      }
    } catch (e) {}

    // Fallback: check query param if token in sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('edit') === '1' || sessionStorage.getItem('tm_token')) {
      isAuth = true;
      initLiveEditor('admin');
    }
  }

  function initLiveEditor(username) {
    injectStyles();
    injectToolbar(username);
    injectMediaModal();
    enableInPlaceEditing();
    setupImagePickers();
    loadMediaLibrary();
  }

  // Inject required CSS styles
  function injectStyles() {
    const style = document.createElement('style');
    style.id = 'tm-live-editor-styles';
    style.textContent = `
      body.tm-live-editing-active {
        padding-top: 54px !important;
      }
      .tm-live-bar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 54px;
        background: #1c1917;
        color: #f5f5f4;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 16px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.35);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .tm-live-bar-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 14px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.2s ease;
        border: none;
        text-decoration: none;
      }
      .tm-live-bar-btn-primary {
        background: #d97706;
        color: #ffffff;
      }
      .tm-live-bar-btn-primary:hover {
        background: #b45309;
      }
      .tm-live-bar-btn-success {
        background: #059669;
        color: #ffffff;
      }
      .tm-live-bar-btn-success:hover {
        background: #047857;
      }
      .tm-live-bar-btn-dark {
        background: #292524;
        color: #d6d3d1;
        border: 1px solid #44403c;
      }
      .tm-live-bar-btn-dark:hover {
        background: #44403c;
        color: #ffffff;
      }
      .tm-editable-text {
        position: relative;
        transition: outline 0.15s ease, background-color 0.15s ease;
      }
      body.tm-editing-on .tm-editable-text:hover {
        outline: 2px dashed #f59e0b !important;
        outline-offset: 3px;
        cursor: text;
        border-radius: 6px;
      }
      body.tm-editing-on .tm-editable-text:focus {
        outline: 2px solid #d97706 !important;
        outline-offset: 3px;
        background-color: rgba(254, 243, 199, 0.35) !important;
        border-radius: 6px;
      }
      .tm-img-wrap {
        position: relative;
      }
      .tm-img-change-badge {
        position: absolute;
        top: 10px;
        left: 10px;
        background: rgba(17, 24, 39, 0.85);
        color: #ffffff;
        backdrop-filter: blur(4px);
        padding: 6px 12px;
        border-radius: 20px;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.2s ease, transform 0.2s ease;
        z-index: 50;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.2);
        display: flex;
        align-items: center;
        gap: 5px;
      }
      body.tm-editing-on .tm-img-wrap:hover .tm-img-change-badge {
        opacity: 1;
        transform: translateY(2px);
      }
      .tm-toast {
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #1c1917;
        color: white;
        padding: 12px 20px;
        border-radius: 16px;
        font-size: 13px;
        font-weight: 700;
        box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        z-index: 100000;
        display: flex;
        align-items: center;
        gap: 10px;
        border: 1px solid #44403c;
        animation: tmFadeIn 0.3s ease;
      }
      @keyframes tmFadeIn {
        from { opacity: 0; transform: translateY(12px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  // Inject top toolbar
  function injectToolbar(username) {
    document.body.classList.add('tm-live-editing-active', 'tm-editing-on');

    const bar = document.createElement('div');
    bar.className = 'tm-live-bar';
    bar.id = 'tm-live-toolbar';
    bar.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px;">
        <span style="font-size:16px;">🐾</span>
        <div>
          <span style="font-weight:900; font-size:13px; color:#ffffff; letter-spacing:-0.2px;">Torres Murcia</span>
          <span style="font-size:10px; font-weight:700; color:#f59e0b; background:#451a03; padding:2px 7px; border-radius:10px; margin-left:6px; border:1px solid #78350f;">EDITOR EN VIVO</span>
        </div>
      </div>

      <div style="display:flex; align-items:center; gap:8px;">
        <!-- Toggle Editing Mode -->
        <button id="tm-toggle-edit-btn" class="tm-live-bar-btn tm-live-bar-btn-dark" title="Alternar entre modo edición directa o modo vista previa">
          <span>✏️</span>
          <span id="tm-edit-status-label">Modo Edición: Activo</span>
        </button>

        <!-- Save Button -->
        <button id="tm-save-live-btn" class="tm-live-bar-btn tm-live-bar-btn-primary" title="Guardar todos los cambios de textos e imágenes">
          <span>💾</span>
          <span id="tm-save-btn-label">Guardar Cambios</span>
        </button>

        <!-- Publish Button -->
        <button id="tm-publish-live-btn" class="tm-live-bar-btn tm-live-bar-btn-success" title="Publicar web para que todos los visitantes vean los cambios">
          <span>🚀</span>
          <span>Publicar Web</span>
        </button>

        <!-- Media Library button -->
        <button id="tm-open-media-btn" class="tm-live-bar-btn tm-live-bar-btn-dark" title="Abrir fotos y galería">
          <span>🖼️</span>
          <span>Imágenes</span>
        </button>

        <!-- Go to Admin Panel -->
        <a href="/admin" class="tm-live-bar-btn tm-live-bar-btn-dark" title="Ir al Panel de Control completo">
          <span>⚙️</span>
          <span>Panel CMS</span>
        </a>
      </div>
    `;

    document.body.prepend(bar);

    // Bind toolbar actions
    document.getElementById('tm-toggle-edit-btn').addEventListener('click', toggleEditMode);
    document.getElementById('tm-save-live-btn').addEventListener('click', saveAllLiveChanges);
    document.getElementById('tm-publish-live-btn').addEventListener('click', publishLiveWeb);
    document.getElementById('tm-open-media-btn').addEventListener('click', () => openMediaModal(null));
  }

  function toggleEditMode() {
    isEditing = !isEditing;
    const label = document.getElementById('tm-edit-status-label');
    const btn = document.getElementById('tm-toggle-edit-btn');

    if (isEditing) {
      document.body.classList.add('tm-editing-on');
      label.textContent = 'Modo Edición: Activo';
      btn.classList.remove('tm-live-bar-btn-primary');
      btn.classList.add('tm-live-bar-btn-dark');
      enableInPlaceEditing();
      showToast('Modo edición activado: Haz clic sobre cualquier texto o foto para editar');
    } else {
      document.body.classList.remove('tm-editing-on');
      label.textContent = 'Modo Vista Previa';
      btn.classList.remove('tm-live-bar-btn-dark');
      btn.classList.add('tm-live-bar-btn-primary');
      disableInPlaceEditing();
      showToast('Modo vista previa: Mostrando la web tal como la ven tus visitantes');
    }
  }

  // Mark all relevant texts on the page as editable
  function enableInPlaceEditing() {
    const textSelectors = [
      '.announcement-text',
      '.announcement-schedule',
      '.hero-badge',
      '.hero-title',
      '.hero-highlight',
      '.hero-desc',
      '.catalog-badge',
      '.catalog-title',
      '.catalog-desc',
      '.guarantee-badge',
      '.guarantee-title',
      '.guarantee-desc',
      '#sec-about_us h2',
      '#sec-about_us p',
      '#sec-happy_day h2',
      '#sec-happy_day p'
    ];

    textSelectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.classList.add('tm-editable-text');
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'false');

        if (!el.dataset.tmBound) {
          el.dataset.tmBound = 'true';
          el.addEventListener('input', () => {
            dirtyCount++;
            updateSaveButtonLabel();
          });
        }
      });
    });
  }

  function disableInPlaceEditing() {
    document.querySelectorAll('.tm-editable-text').forEach(el => {
      el.removeAttribute('contenteditable');
    });
  }

  function updateSaveButtonLabel() {
    const saveBtn = document.getElementById('tm-save-btn-label');
    if (saveBtn) {
      if (dirtyCount > 0) {
        saveBtn.textContent = `Guardar Cambios (${dirtyCount})`;
        document.getElementById('tm-save-live-btn').style.background = '#ea580c';
        document.getElementById('tm-save-live-btn').style.boxShadow = '0 0 14px rgba(234, 88, 12, 0.7)';
      } else {
        saveBtn.textContent = 'Guardar Cambios';
        document.getElementById('tm-save-live-btn').style.background = '#d97706';
        document.getElementById('tm-save-live-btn').style.boxShadow = 'none';
      }
    }
  }

  // Setup photo click and hover badge
  function setupImagePickers() {
    // Key images to allow live replacement
    const imgSelectors = [
      '#sec-hero img',
      '#sec-about_us img',
      '#sec-happy_day img',
      '#sec-ethics_guarantee img',
      '#breedsGrid img'
    ];

    imgSelectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(img => {
        const parent = img.parentElement;
        if (!parent || parent.classList.contains('tm-img-wrap')) return;

        parent.classList.add('tm-img-wrap');

        const badge = document.createElement('button');
        badge.className = 'tm-img-change-badge';
        badge.innerHTML = '<span>📷</span> <span>Cambiar Foto</span>';
        badge.onclick = (e) => {
          e.stopPropagation();
          e.preventDefault();
          openMediaModal(img);
        };

        parent.appendChild(badge);
      });
    });
  }

  // In-page Media Modal
  function injectMediaModal() {
    const modal = document.createElement('div');
    modal.id = 'tm-live-media-modal';
    modal.style.cssText = `
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.75);
      z-index: 100000;
      backdrop-filter: blur(4px);
      align-items: center;
      justify-content: center;
      padding: 16px;
    `;

    modal.innerHTML = `
      <div style="background:white; border-radius:24px; max-width:850px; width:100%; max-height:85vh; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">
        <div style="padding:16px 20px; border-bottom:1px solid #e7e5e4; display:flex; align-items:center; justify-content:space-between; background:#fafaf9;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:20px;">🖼️</span>
            <div>
              <h3 style="margin:0; font-size:15px; font-weight:900; color:#1c1917;">Biblioteca de Fotografías</h3>
              <p style="margin:2px 0 0 0; font-size:11px; color:#78716c;">Elige una foto para colocarla en la web o sube una nueva desde tu ordenador o móvil</p>
            </div>
          </div>
          <button id="tm-close-media-modal" style="width:32px; height:32px; border-radius:50%; border:none; background:#e7e5e4; cursor:pointer; font-weight:bold; font-size:16px;">×</button>
        </div>

        <!-- Upload Bar -->
        <div style="padding:12px 20px; background:#f5f5f4; border-bottom:1px solid #e7e5e4; display:flex; align-items:center; justify-content:space-between; gap:12px;">
          <input type="text" id="tm-media-search" placeholder="🔍 Buscar imagen..." style="padding:8px 14px; border-radius:12px; border:1px solid #d6d3d1; font-size:12px; width:240px; outline:none;">
          <label style="background:#d97706; color:white; padding:8px 16px; border-radius:12px; font-size:12px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            <span>📤</span> <span>Subir Nueva Foto</span>
            <input type="file" id="tm-live-file-upload" accept="image/*" style="display:none;">
          </label>
        </div>

        <!-- Grid of Images -->
        <div id="tm-media-grid" style="padding:20px; overflow-y:auto; flex:1; display:grid; grid-template-columns:repeat(auto-fill, minmax(130px, 1fr)); gap:12px; background:#ffffff;">
          <div style="grid-column:1/-1; text-align:center; padding:40px; color:#a8a29e;">Cargando fotografías...</div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    document.getElementById('tm-close-media-modal').onclick = () => {
      modal.style.display = 'none';
      activeImageTarget = null;
    };

    document.getElementById('tm-media-search').oninput = (e) => {
      renderMediaItems(e.target.value.toLowerCase().trim());
    };

    document.getElementById('tm-live-file-upload').onchange = handleLiveUpload;
  }

  async function loadMediaLibrary() {
    try {
      const res = await fetch('/api/admin/media');
      if (res.ok) {
        const data = await res.json();
        if (data && data.media) {
          mediaList = data.media;
          renderMediaItems('');
        }
      }
    } catch (e) {}
  }

  function renderMediaItems(filter) {
    const grid = document.getElementById('tm-media-grid');
    if (!grid) return;

    let items = mediaList;
    if (filter) {
      items = items.filter(m => (m.original_name && m.original_name.toLowerCase().includes(filter)) || (m.filename && m.filename.toLowerCase().includes(filter)));
    }

    if (items.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:#78716c;">No se encontraron fotografías</div>';
      return;
    }

    grid.innerHTML = items.map(m => `
      <div class="tm-media-card" onclick="window.__tmSelectMedia('/${m.url}')" style="cursor:pointer; background:#fafaf9; border:1px solid #e7e5e4; border-radius:14px; overflow:hidden; transition:transform 0.15s, border-color 0.15s; padding:4px;">
        <div style="height:90px; display:flex; align-items:center; justify-content:center; overflow:hidden; border-radius:10px; background:#f5f5f4;">
          <img src="/${m.url}" alt="${m.original_name}" style="max-width:100%; max-height:100%; object-fit:contain;">
        </div>
        <p style="margin:4px 0 0 0; font-size:10px; font-weight:700; color:#44403c; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; text-align:center;">${m.original_name || m.filename}</p>
      </div>
    `).join('');
  }

  function openMediaModal(targetImg) {
    activeImageTarget = targetImg;
    const modal = document.getElementById('tm-live-media-modal');
    modal.style.display = 'flex';
  }

  window.__tmSelectMedia = function(url) {
    if (activeImageTarget) {
      activeImageTarget.src = url;
      dirtyCount++;
      updateSaveButtonLabel();
      showToast('Foto actualizada en la web');
    }
    document.getElementById('tm-live-media-modal').style.display = 'none';
    activeImageTarget = null;
  };

  async function handleLiveUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append('file', file);

    try {
      showToast('Subiendo fotografía...', 2000);
      const res = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: fd
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('¡Foto subida con éxito!', 2000);
        await loadMediaLibrary();
        if (data.media && data.media.url) {
          window.__tmSelectMedia('/' + data.media.url);
        }
      } else {
        alert(data.error || 'Error al subir la imagen');
      }
    } catch (err) {
      alert('Error de conexión al subir');
    }
  }

  // Save all live changes into SQLite database
  async function saveAllLiveChanges() {
    const saveBtn = document.getElementById('tm-save-live-btn');
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<span>⏳</span> <span>Guardando...</span>';

    try {
      // 1. Hero Section
      const heroBadge = document.querySelector('.hero-badge')?.textContent?.trim() || '';
      const heroTitle = document.querySelector('.hero-title')?.textContent?.trim() || '';
      const heroHighlight = document.querySelector('.hero-highlight')?.textContent?.trim() || '';
      const heroDesc = document.querySelector('.hero-desc')?.textContent?.trim() || '';

      await fetch('/api/admin/sections/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            badge: heroBadge,
            title: heroTitle,
            title_highlight: heroHighlight,
            description: heroDesc
          }
        })
      });

      // 2. Announcement bar
      const annText = document.querySelector('.announcement-text')?.textContent?.trim() || '';
      const annSchedule = document.querySelector('.announcement-schedule')?.textContent?.trim() || '';
      await fetch('/api/admin/sections/announcement_bar', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            text: annText,
            schedule: annSchedule,
            phone: '613 633 421'
          }
        })
      });

      // 3. Breeds Catalog Header
      const catBadge = document.querySelector('.catalog-badge')?.textContent?.trim() || '';
      const catTitle = document.querySelector('.catalog-title')?.textContent?.trim() || '';
      const catDesc = document.querySelector('.catalog-desc')?.textContent?.trim() || '';
      await fetch('/api/admin/sections/breeds_catalog', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            badge: catBadge,
            title: catTitle,
            description: catDesc
          }
        })
      });

      // 4. About Us
      const aboutTitle = document.querySelector('#sec-about_us h2')?.textContent?.trim() || '';
      const aboutDesc = document.querySelector('#sec-about_us p')?.textContent?.trim() || '';
      await fetch('/api/admin/sections/about_us', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            title: aboutTitle,
            description: aboutDesc
          }
        })
      });

      // 5. Happy Day
      const happyTitle = document.querySelector('#sec-happy_day h2')?.textContent?.trim() || '';
      const happyDesc = document.querySelector('#sec-happy_day p')?.textContent?.trim() || '';
      await fetch('/api/admin/sections/happy_day', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            title: happyTitle,
            description: happyDesc
          }
        })
      });

      // 6. Guarantee Section
      const guarBadge = document.querySelector('.guarantee-badge')?.textContent?.trim() || '';
      const guarTitle = document.querySelector('.guarantee-title')?.textContent?.trim() || '';
      const guarDesc = document.querySelector('.guarantee-desc')?.textContent?.trim() || '';
      await fetch('/api/admin/sections/ethics_guarantee', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            badge: guarBadge,
            title: guarTitle,
            description: guarDesc
          }
        })
      });

      // 7. Auto-Publish changes to data.js & public caches
      await fetch('/api/admin/publish', { method: 'POST' });

      dirtyCount = 0;
      updateSaveButtonLabel();
      showToast('✅ ¡Todos los cambios han sido guardados y publicados con éxito!');
    } catch (err) {
      alert('Error al guardar los cambios en la base de datos.');
    } finally {
      saveBtn.disabled = false;
      updateSaveButtonLabel();
    }
  }

  async function publishLiveWeb() {
    try {
      showToast('Publicando cambios en la web...', 1500);
      const res = await fetch('/api/admin/publish', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('🚀 ¡Web publicada con éxito para todos los visitantes!');
      } else {
        alert(data.error || 'Error al publicar');
      }
    } catch (e) {
      alert('Error de conexión al publicar');
    }
  }

  function showToast(msg, duration = 3000) {
    const existing = document.getElementById('tm-live-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'tm-live-toast';
    toast.className = 'tm-toast';
    toast.innerHTML = `<span>✨</span> <span>${msg}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      if (toast) toast.remove();
    }, duration);
  }

  // Execute on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkAuth);
  } else {
    checkAuth();
  }

})();
