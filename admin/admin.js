// Torres Murcia CMS - Static & Local Backend Adapter
function resolveAssetUrl(u) {
  if (!u) return '';
  if (u.startsWith('http://') || u.startsWith('https://') || u.startsWith('data:') || u.startsWith('../')) return u;
  if (u.startsWith('/')) return '..' + u;
  return '../' + u;
}

(function setupStaticCMSFallback() {
  const originalFetch = window.fetch.bind(window);
  let staticMode = !['localhost', '127.0.0.1'].includes(window.location.hostname);

  function jsonRes(obj, status = 200) {
    return new Response(JSON.stringify(obj), {
      status,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  function getBreeds() {
    try {
      if (localStorage.getItem('tm_cms_data_version') !== '20261205c') {
        localStorage.removeItem('tm_cms_breeds');
        localStorage.removeItem('tm_cms_sections');
        localStorage.setItem('tm_cms_data_version', '20261205c');
      }
      const saved = localStorage.getItem('tm_cms_breeds');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    const base = typeof BREEDS_DATA !== 'undefined' ? BREEDS_DATA : (Array.isArray(window.BREEDS_DATA) ? window.BREEDS_DATA : []);
    const normalized = base.map((b, i) => ({
      ...b,
      is_active: b.is_active !== undefined ? b.is_active : 1,
      sort_order: b.sort_order !== undefined ? b.sort_order : i + 1,
      image: b.image || b.img || ''
    }));
    if (normalized.length > 0) {
      localStorage.setItem('tm_cms_breeds', JSON.stringify(normalized));
    }
    return normalized;
  }

  function saveBreeds(list) {
    localStorage.setItem('tm_cms_breeds', JSON.stringify(list));
  }

  function getStore(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      if (v) {
        const parsed = JSON.parse(v);
        if (!(Array.isArray(parsed) && parsed.length === 0 && Array.isArray(fallback) && fallback.length > 0)) {
          return parsed;
        }
      }
    } catch (e) {}
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }

  function setStore(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function defaultMedia() {
    const breeds = getBreeds();
    const items = [];
    breeds.forEach((b, idx) => {
      if (b.image) {
        items.push({ id: idx + 1, url: b.image, original_name: b.name + '.jpg', alt_text: b.name, filename: b.id + '.jpg' });
      }
    });
    return items;
  }

  function defaultSettings() {
    return {
      site_title: 'Torres Murcia Criadero | Razas y Padres',
      phone: '613 633 421',
      phone_clean: '34613633421',
      whatsapp_msg: 'Hola! Me interesa información sobre vuestros cachorros',
      address: 'Murcia, España',
      hours: 'Lunes a Domingo: 09:00 - 21:00',
      seo_description: 'Criadero familiar Torres Murcia. 18 razas oficiales seleccionadas con garantía sanitaria.'
    };
  }

  function defaultSections() {
    return [
      {
        id: 'announcement_bar',
        name: 'Barra de Anuncio Superior',
        order_index: 1,
        is_visible: 1,
        data: {
          text: 'Camadas 2026 disponibles con entrega segura en toda España',
          schedule: 'Horario: Lunes a Domingo de 9:00 a 20:00 h',
          phone: '613 633 421'
        }
      },
      {
        id: 'hero',
        name: 'Sección Principal (Hero)',
        order_index: 2,
        is_visible: 1,
        data: {
          badge: 'Criadero Profesional en Murcia • Envíos a toda España',
          title: 'Torres Murcia Criadero',
          title_highlight: 'Amor, Dedicación y Cría Responsable',
          description: 'Con más de 20 años de experiencia, en Torres Murcia compartimos nuestra dedicación y conocimiento para ayudarte a cuidar, entender y disfrutar de la maravillosa relación con tu compañero fiel.'
        }
      },
      {
        id: 'breeds_catalog',
        name: 'Catálogo de Razas y Padres',
        order_index: 3,
        is_visible: 1,
        data: {
          badge: 'Catálogo Oficial Exclusivo',
          title: 'Nuestras 18 Razas y sus Padres',
          description: 'Pulsa en cualquier raza para ver sus padres reproductores reales, fotos, pedigrí oficial y certificados de salud veterinarios.'
        }
      },
      {
        id: 'about_us',
        name: 'Acerca de Torres Murcia',
        order_index: 4,
        is_visible: 1,
        data: {
          title: 'Acerca de Torres Murcia',
          description: 'Más de 20 años dedicados a la cría responsable de las mejores razas familiares con núcleo zoológico autorizado.'
        }
      },
      {
        id: 'ethics_guarantee',
        name: 'Compromiso y Garantía Sanitaria',
        order_index: 5,
        is_visible: 1,
        data: {
          badge: 'Compromiso Sanitario',
          title: 'Salud, Bienestar y Transparencia Absoluta',
          description: 'No vendemos perros: criamos compañeros de vida con un estricto protocolo veterinario.'
        }
      },
      {
        id: 'contacto',
        name: 'Contacto Directo (WhatsApp y Redes)',
        order_index: 6,
        is_visible: 1,
        data: {
          badge: 'Atención Personalizada',
          title: '¿Interesado en un Cachorro o Camada?',
          description: 'Escríbenos directamente por WhatsApp o en nuestras redes sociales. Te informaremos de las próximas camadas, disponibilidad de cachorros y fotos de los padres reproductores.'
        }
      }
    ];
  }

  function handleStaticApi(path, options = {}) {
    const method = (options.method || 'GET').toUpperCase();
    let body = {};
    if (options.body && typeof options.body === 'string') {
      try { body = JSON.parse(options.body); } catch (e) {}
    }

    if (path === '/api/auth/me') {
      const token = localStorage.getItem('tm_admin_token');
      return jsonRes({ authenticated: !!token, username: localStorage.getItem('tm_admin_user') || 'admin' });
    }
    if (path === '/api/auth/logout') {
      return jsonRes({ success: true });
    }
    if (path === '/api/admin/stats') {
      const breeds = getBreeds();
      const media = getStore('tm_cms_media', defaultMedia());
      const sections = getStore('tm_cms_sections', defaultSections());
      const leads = getStore('tm_cms_leads', []);
      return jsonRes({
        stats: {
          active_breeds: breeds.filter(b => b.is_active).length,
          total_media: media.length,
          active_sections: sections.length || 7,
          total_leads: leads.length
        }
      });
    }
    if (path === '/api/admin/breeds') {
      if (method === 'GET') return jsonRes({ breeds: getBreeds() });
      if (method === 'POST') {
        const list = getBreeds();
        const idx = list.findIndex(b => b.id === body.id);
        const item = { ...body, is_active: body.is_active !== undefined ? body.is_active : 1 };
        if (idx >= 0) list[idx] = { ...list[idx], ...item };
        else list.push({ ...item, id: item.id || ('raza-' + Date.now()) });
        saveBreeds(list);
        return jsonRes({ success: true, message: 'Raza guardada correctamente', breed: item });
      }
    }
    if (path.startsWith('/api/admin/breeds/') && method === 'DELETE') {
      const id = decodeURIComponent(path.split('/').pop());
      const list = getBreeds().filter(b => String(b.id) !== id);
      saveBreeds(list);
      return jsonRes({ success: true });
    }
    if (path === '/api/admin/sections') {
      return jsonRes({ sections: getStore('tm_cms_sections', []) });
    }
    if (path === '/api/admin/sections/reorder' && method === 'POST') {
      return jsonRes({ success: true });
    }
    if (path.startsWith('/api/admin/sections/')) {
      const secId = path.split('/').pop();
      const sections = getStore('tm_cms_sections', defaultSections());
      if (method === 'GET') {
        return jsonRes({ section: sections.find(s => s.id === secId) || { id: secId, title: secId, is_visible: 1 } });
      }
      const idx = sections.findIndex(s => s.id === secId);
      if (idx >= 0) sections[idx] = { ...sections[idx], ...body };
      else sections.push({ id: secId, ...body });
      setStore('tm_cms_sections', sections);
      return jsonRes({ success: true, message: 'Sección actualizada correctamente' });
    }
    if (path === '/api/admin/pages') {
      const pages = getStore('tm_cms_pages', [
        { slug: 'acerca-de', title: 'Acerca de Torres Murcia', content: '' },
        { slug: 'nuevo-hogar', title: 'El Día Más Feliz (Entregas)', content: '' },
        { slug: 'garantia', title: 'Garantía Sanitaria', content: '' }
      ]);
      if (method === 'GET') return jsonRes({ pages });
      const idx = pages.findIndex(p => p.slug === body.slug);
      if (idx >= 0) pages[idx] = { ...pages[idx], ...body };
      else pages.push(body);
      setStore('tm_cms_pages', pages);
      return jsonRes({ success: true, message: 'Página guardada correctamente' });
    }
    if (path.startsWith('/api/admin/pages/')) {
      const slug = path.split('/').pop();
      const pages = getStore('tm_cms_pages', []);
      if (method === 'DELETE') {
        setStore('tm_cms_pages', pages.filter(p => p.slug !== slug));
        return jsonRes({ success: true });
      }
      return jsonRes({ page: pages.find(p => p.slug === slug) || { slug, title: slug, content: '' } });
    }
    if (path === '/api/admin/media') {
      return jsonRes({ media: getStore('tm_cms_media', defaultMedia()) });
    }
    if (path === '/api/admin/media/upload' && method === 'POST') {
      const media = getStore('tm_cms_media', defaultMedia());
      const newItem = { id: Date.now(), url: body.url || '../img/logo.png', original_name: 'imagen.jpg', alt_text: '' };
      media.unshift(newItem);
      setStore('tm_cms_media', media);
      return jsonRes({ success: true, media: newItem });
    }
    if (path.startsWith('/api/admin/media/') && method === 'DELETE') {
      const id = path.split('/').pop();
      const media = getStore('tm_cms_media', defaultMedia()).filter(m => String(m.id) !== id);
      setStore('tm_cms_media', media);
      return jsonRes({ success: true });
    }
    if (path === '/api/admin/settings') {
      if (method === 'GET') return jsonRes({ settings: getStore('tm_cms_settings', defaultSettings()) });
      const merged = { ...getStore('tm_cms_settings', defaultSettings()), ...body };
      setStore('tm_cms_settings', merged);
      return jsonRes({ success: true, settings: merged });
    }
    if (path === '/api/admin/change-password' && method === 'POST') {
      if (body.new_password) localStorage.setItem('tm_admin_pass_b64', btoa(body.new_password));
      return jsonRes({ success: true, message: 'Contraseña actualizada en este navegador' });
    }
    if (path === '/api/admin/leads') {
      return jsonRes({ leads: getStore('tm_cms_leads', []) });
    }
    if (path.startsWith('/api/admin/leads/')) {
      const id = path.split('/').pop();
      let leads = getStore('tm_cms_leads', []);
      if (method === 'DELETE') leads = leads.filter(l => String(l.id) !== id);
      else leads = leads.map(l => String(l.id) === id ? { ...l, ...body } : l);
      setStore('tm_cms_leads', leads);
      return jsonRes({ success: true });
    }
    if (path === '/api/admin/publish' && method === 'POST') {
      return jsonRes({ success: true, message: 'Cambios guardados en este navegador (Modo Estático)' });
    }
    return jsonRes({ success: true });
  }

  window.fetch = async function(input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.startsWith('/api/')) {
      if (staticMode) {
        return handleStaticApi(url, init);
      }
      try {
        const res = await originalFetch(input, init);
        if (res.status === 404 || res.status === 405) {
          staticMode = true;
          return handleStaticApi(url, init);
        }
        return res;
      } catch (e) {
        staticMode = true;
        return handleStaticApi(url, init);
      }
    }
    return originalFetch(input, init);
  };
})();

// Torres Murcia CMS - Core Admin Controller
// Complete state management, visual editor, breed CRUD, media library and SEO.

const CMS = {
  currentTab: 'dashboard',
  stats: {},
  breeds: [],
  sections: [],
  pages: [],
  currentPageSlug: 'acerca-de',
  sectionsMode: 'liveweb',
  media: [],
  settings: {},
  activeBreedId: null,
  activeMediaTargetInput: null,
  hasUnpublishedChanges: false,

  async init() {
    // 1. Check Auth
    const isAuthed = await this.checkAuth();
    if (!isAuthed) {
      window.location.href = './login.html';
      return;
    }

    // 2. Load Initial Data
    await Promise.all([
      this.loadStats(),
      this.loadBreeds(),
      this.loadSections(),
      this.loadPages(),
      this.loadMedia(),
      this.loadSettings()
    ]);

    // 3. Setup Navigation & Gutenberg Engine
    this.setupNav();
    GUTENBERG.init();
    this.renderCurrentTab();
  },

  async checkAuth() {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated) {
          const userElem = document.getElementById('admin-username-display');
          if (userElem) userElem.textContent = data.username || 'admin';
          return true;
        }
      }
    } catch (e) {
      console.error('Auth error', e);
    }
    return false;
  },

  async logout() {
    if (!confirm('¿Seguro que deseas cerrar sesión?')) return;
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    localStorage.removeItem('tm_admin_token');
    window.location.href = './login.html';
  },

  setupNav() {
    const navLinks = document.querySelectorAll('[data-tab-target]');
    navLinks.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = btn.getAttribute('data-tab-target');
        this.switchTab(tab);
      });
    });
  },

  switchTab(tab) {
    this.currentTab = tab;
    // Update active classes on nav
    document.querySelectorAll('[data-tab-target]').forEach(b => {
      const isCurrent = b.getAttribute('data-tab-target') === tab;
      if (isCurrent) {
        b.classList.add('bg-amber-700', 'text-white', 'shadow-sm');
        b.classList.remove('text-stone-300', 'hover:bg-stone-800');
      } else {
        b.classList.remove('bg-amber-700', 'text-white', 'shadow-sm');
        b.classList.add('text-stone-300', 'hover:bg-stone-800');
      }
    });

    // Mobile bottom bar classes
    document.querySelectorAll('[data-mobile-tab]').forEach(b => {
      const isCurrent = b.getAttribute('data-mobile-tab') === tab;
      if (isCurrent) {
        b.classList.add('text-amber-500');
        b.classList.remove('text-stone-400');
      } else {
        b.classList.remove('text-amber-500');
        b.classList.add('text-stone-400');
      }
    });

    this.renderCurrentTab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderCurrentTab() {
    const panels = ['dashboard', 'breeds', 'sections', 'pages', 'media', 'seo', 'settings', 'leads'];
    panels.forEach(p => {
      const el = document.getElementById(`tab-${p}`);
      if (el) {
        if (p === this.currentTab) {
          el.classList.remove('hidden');
        } else {
          el.classList.add('hidden');
        }
      }
    });

    if (this.currentTab === 'dashboard') this.renderDashboard();
    if (this.currentTab === 'breeds') this.renderBreedsList();
    if (this.currentTab === 'sections') this.renderSectionsList();
    if (this.currentTab === 'pages') this.renderPages();
    if (this.currentTab === 'media') this.renderMediaGrid();
    if (this.currentTab === 'seo') this.renderSEO();
    if (this.currentTab === 'settings') this.renderSettings();
    if (this.currentTab === 'leads') this.loadLeads();
  },

  // ------------------- TOAST NOTIFICATIONS -------------------
  showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    if (type === 'success') {
      toast.className = 'fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 bg-stone-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 transition-all transform translate-y-0 opacity-100';
      toastIcon.innerHTML = '✅';
    } else if (type === 'error') {
      toast.className = 'fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 bg-stone-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-rose-500/40 flex items-center gap-3 transition-all transform translate-y-0 opacity-100';
      toastIcon.innerHTML = '⚠️';
    } else {
      toast.className = 'fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 bg-stone-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-amber-500/40 flex items-center gap-3 transition-all transform translate-y-0 opacity-100';
      toastIcon.innerHTML = 'ℹ️';
    }

    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => {
      toast.className = 'hidden';
    }, 4000);
  },

  markUnpublished() {
    this.hasUnpublishedChanges = true;
    const badge = document.getElementById('unsaved-pill');
    if (badge) badge.classList.remove('hidden');
  },

  markPublished() {
    this.hasUnpublishedChanges = false;
    const badge = document.getElementById('unsaved-pill');
    if (badge) badge.classList.add('hidden');
  },

  // ------------------- API LOADERS -------------------
  async loadStats() {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const d = await res.json();
        this.stats = d.stats || {};
      }
    } catch (e) {
      console.error(e);
    }
  },

  async loadBreeds() {
    try {
      const res = await fetch('/api/admin/breeds');
      if (res.ok) {
        const d = await res.json();
        this.breeds = d.breeds || [];
      }
    } catch (e) {
      console.error(e);
    }
  },

  async loadSections() {
    try {
      const res = await fetch('/api/admin/sections');
      if (res.ok) {
        const d = await res.json();
        this.sections = d.sections || [];
      }
    } catch (e) {
      console.error(e);
    }
  },

  async loadMedia() {
    try {
      const res = await fetch('/api/admin/media');
      if (res.ok) {
        const d = await res.json();
        this.media = d.media || [];
      }
    } catch (e) {
      console.error(e);
    }
  },

  async loadSettings() {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const d = await res.json();
        this.settings = d.settings || {};
      }
    } catch (e) {
      console.error(e);
    }
  },

  // ------------------- PUBLISH -------------------
  async publishChanges() {
    const btn = document.getElementById('btn-publish');
    if (btn) btn.disabled = true;

    try {
      const res = await fetch('/api/admin/publish', { method: 'POST' });
      const data = await res.json();

      if (res.ok && data.success) {
        this.markPublished();
        this.showToast(data.message, 'success');
      } else {
        this.showToast(data.error || 'Error al publicar', 'error');
      }
    } catch (e) {
      this.showToast('Error de conexión con el servidor', 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  },

  // ------------------- 1. DASHBOARD -------------------
  renderDashboard() {
    document.getElementById('stat-active-breeds').textContent = this.stats.active_breeds || this.breeds.filter(b => b.is_active).length || '17';
    document.getElementById('stat-total-media').textContent = this.stats.total_media || this.media.length || '0';
    document.getElementById('stat-active-sections').textContent = this.stats.active_sections || this.sections.filter(s => s.is_visible).length || '7';
    document.getElementById('stat-total-leads').textContent = this.stats.total_leads || '0';

    // Recent activity list
    const breedPreview = document.getElementById('dashboard-breeds-preview');
    if (breedPreview) {
      breedPreview.innerHTML = this.breeds.slice(0, 6).map(b => {
        const reps = Array.isArray(b.reproductores) ? b.reproductores : [];
        const repFather = reps.find(r => r.role === 'macho' || r.role === 'pareja');
        const repMother = reps.find(r => r.role === 'hembra');
        const fatherName = (b.parents && b.parents.father && b.parents.father.name) || (repFather && repFather.name) || (reps[0] && reps[0].name) || 'Por confirmar';
        return `
          <div class="flex items-center justify-between p-3.5 bg-stone-50 rounded-2xl border border-stone-200/80 hover:bg-stone-100 transition-colors">
            <div class="flex items-center gap-3">
              <img src="${resolveAssetUrl(b.image)}" alt="${b.name}" class="w-12 h-12 rounded-xl object-contain bg-white p-0.5 border border-stone-200" onerror="this.src='../img/padres/padre_01.png'">
              <div>
                <h4 class="text-sm font-bold text-stone-900">${b.name}</h4>
                <p class="text-xs text-stone-500">Padre: <strong>${fatherName}</strong></p>
              </div>
            </div>
            <button onclick="CMS.openBreedEditor('${b.id}')" class="px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs font-bold text-stone-700 hover:bg-amber-50 hover:text-amber-800 transition">
              Editar
            </button>
          </div>
        `;
      }).join('');
    }
  },

  // ------------------- 2. BREEDS & PARENTS (CRUD) -------------------
  renderBreedsList() {
    const container = document.getElementById('breeds-list-container');
    const searchVal = (document.getElementById('breed-search-input')?.value || '').toLowerCase().trim();
    const filterCat = document.getElementById('breed-category-filter')?.value || 'all';

    let list = this.breeds;
    if (searchVal) {
      list = list.filter(b => b.name.toLowerCase().includes(searchVal) || (b.tagline && b.tagline.toLowerCase().includes(searchVal)));
    }
    if (filterCat !== 'all') {
      list = list.filter(b => b.category === filterCat);
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12 text-stone-400">
          <div class="text-4xl mb-2">🔍</div>
          <p class="font-bold text-stone-600">No hay razas que coincidan con la búsqueda</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(b => {
      const reps = Array.isArray(b.reproductores) ? b.reproductores : [];
      const repF = reps.find(r => r.role === 'macho' || r.role === 'pareja');
      const repM = reps.find(r => r.role === 'hembra');
      const f = (b.parents && b.parents.father && b.parents.father.name) ? b.parents.father : (repF || {});
      const m = (b.parents && b.parents.mother && b.parents.mother.name) ? b.parents.mother : (repM || {});
      const isAct = b.is_active ? true : false;
      return `
        <div class="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
          <div>
            <div class="relative h-48 rounded-2xl overflow-hidden bg-gradient-to-b from-stone-50 to-stone-100 mb-4 border border-stone-200/80 flex items-center justify-center p-2">
              <img src="${resolveAssetUrl(b.image)}" alt="${b.name}" class="max-w-full max-h-full w-auto h-auto object-contain drop-shadow-xs" onerror="this.src='../img/padres/padre_01.png'">
              <span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-stone-800 border border-stone-200">
                ${b.category.toUpperCase()}
              </span>
              <span class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${isAct ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}">
                ${isAct ? 'Activa' : 'Oculta'}
              </span>
            </div>

            <h3 class="text-lg font-black text-stone-900 mb-1">${b.name}</h3>
            <p class="text-xs text-stone-500 line-clamp-2 mb-3">${b.tagline || b.description}</p>

            <!-- Real Parents Info -->
            <div class="bg-amber-50/60 p-3 rounded-2xl border border-amber-200/60 text-xs mb-3 space-y-1">
              <div><strong class="text-amber-900">Padre:</strong> <span class="text-stone-800">${f.name || 'Sin especificar'}</span></div>
              <div><strong class="text-amber-900">Madre:</strong> <span class="text-stone-800">${m.name || 'Sin especificar'}</span></div>
            </div>
          </div>

          <div class="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
            <button onclick="CMS.openBreedEditor('${b.id}')" class="flex-1 bg-amber-700 hover:bg-amber-800 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-xs flex items-center justify-center gap-1.5">
              <span>✏️</span> Editar Raza y Padres
            </button>
            <button onclick="CMS.deleteBreed('${b.id}')" class="w-9 h-9 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 flex items-center justify-center text-sm transition" title="Eliminar raza">
              🗑️
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  openBreedEditor(id = null) {
    this.activeBreedId = id;
    const modal = document.getElementById('breed-modal');
    const title = document.getElementById('breed-modal-title');

    let b = null;
    if (id) {
      b = this.breeds.find(item => item.id === id);
      title.textContent = `Editar Raza: ${b.name}`;
    } else {
      title.textContent = 'Crear Nueva Raza';
      b = {
        id: '',
        name: '',
        category: 'toy',
        tagline: '',
        size: '',
        lifespan: '',
        coat: '',
        energy: 'Media',
        origin: '',
        image: 'img/razas/bichon-maltes.png',
        description: '',
        highlights: [],
        parents: {
          father: { name: '', title: '', image: '', notes: '', tests: '' },
          mother: { name: '', title: '', image: '', notes: '', tests: '' }
        },
        puppies: [],
        is_active: 1
      };
    }

    document.getElementById('b-id').value = b.id || '';
    document.getElementById('b-name').value = b.name || '';
    document.getElementById('b-category').value = b.category || 'toy';
    document.getElementById('b-tagline').value = b.tagline || '';
    document.getElementById('b-size').value = b.size || '';
    document.getElementById('b-lifespan').value = b.lifespan || '';
    document.getElementById('b-coat').value = b.coat || '';
    document.getElementById('b-energy').value = b.energy || '';
    document.getElementById('b-origin').value = b.origin || '';
    document.getElementById('b-image').value = b.image || '';
    document.getElementById('b-desc').value = b.description || '';
    document.getElementById('b-highlights').value = Array.isArray(b.highlights) ? b.highlights.join('\n') : '';
    document.getElementById('b-active').checked = b.is_active ? true : false;

    const reps = Array.isArray(b.reproductores) ? b.reproductores : [];
    const repF = reps.find(r => r.role === 'macho' || r.role === 'pareja') || {};
    const repM = reps.find(r => r.role === 'hembra') || {};

    // Father
    const f = (b.parents && b.parents.father && b.parents.father.name) ? b.parents.father : repF;
    document.getElementById('b-father-name').value = f.name || '';
    document.getElementById('b-father-title').value = f.title || f.tagline || '';
    document.getElementById('b-father-image').value = f.image || f.photo || '';
    document.getElementById('b-father-notes').value = f.notes || f.temperament || '';
    document.getElementById('b-father-tests').value = Array.isArray(f.tests) ? f.tests.join(', ') : (f.tests || '');

    // Mother
    const m = (b.parents && b.parents.mother && b.parents.mother.name) ? b.parents.mother : repM;
    document.getElementById('b-mother-name').value = m.name || '';
    document.getElementById('b-mother-title').value = m.title || m.tagline || '';
    document.getElementById('b-mother-image').value = m.image || m.photo || '';
    document.getElementById('b-mother-notes').value = m.notes || m.temperament || '';
    document.getElementById('b-mother-tests').value = Array.isArray(m.tests) ? m.tests.join(', ') : (m.tests || '');

    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  },

  closeBreedEditor() {
    document.getElementById('breed-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  },

  async saveBreed(e) {
    if (e) e.preventDefault();
    const id = document.getElementById('b-id').value.trim() || document.getElementById('b-name').value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const name = document.getElementById('b-name').value.trim();

    if (!name) {
      alert('Por favor introduce el nombre de la raza.');
      return;
    }

    const hlText = document.getElementById('b-highlights').value;
    const highlights = hlText.split('\n').map(s => s.trim()).filter(Boolean);

    const fTestsRaw = document.getElementById('b-father-tests').value;
    const mTestsRaw = document.getElementById('b-mother-tests').value;

    const existingBreed = this.breeds.find(item => item.id === id) || {};
    let updatedReps = Array.isArray(existingBreed.reproductores) ? [...existingBreed.reproductores] : [];
    const fNameVal = document.getElementById('b-father-name').value.trim();
    const fTitleVal = document.getElementById('b-father-title').value.trim();
    const fImgVal = document.getElementById('b-father-image').value.trim();
    const mNameVal = document.getElementById('b-mother-name').value.trim();
    const mTitleVal = document.getElementById('b-mother-title').value.trim();
    const mImgVal = document.getElementById('b-mother-image').value.trim();

    if (fNameVal) {
      const fIdx = updatedReps.findIndex(r => r.role === 'macho' || r.role === 'pareja');
      const fEntry = { ...(fIdx >= 0 ? updatedReps[fIdx] : {}), name: fNameVal, role: 'macho', tagline: fTitleVal, image: fImgVal, breed: name };
      if (fIdx >= 0) updatedReps[fIdx] = fEntry;
      else updatedReps.unshift(fEntry);
    }
    if (mNameVal) {
      const mIdx = updatedReps.findIndex(r => r.role === 'hembra');
      const mEntry = { ...(mIdx >= 0 ? updatedReps[mIdx] : {}), name: mNameVal, role: 'hembra', tagline: mTitleVal, image: mImgVal, breed: name };
      if (mIdx >= 0) updatedReps[mIdx] = mEntry;
      else updatedReps.push(mEntry);
    }

    const breedPayload = {
      id: id,
      name: name,
      reproductores: updatedReps,
      category: document.getElementById('b-category').value,
      tagline: document.getElementById('b-tagline').value,
      size: document.getElementById('b-size').value,
      lifespan: document.getElementById('b-lifespan').value,
      coat: document.getElementById('b-coat').value,
      energy: document.getElementById('b-energy').value,
      origin: document.getElementById('b-origin').value,
      image: document.getElementById('b-image').value,
      description: document.getElementById('b-desc').value,
      highlights: highlights,
      is_active: document.getElementById('b-active').checked ? 1 : 0,
      parents: {
        father: {
          name: document.getElementById('b-father-name').value,
          title: document.getElementById('b-father-title').value,
          image: document.getElementById('b-father-image').value,
          notes: document.getElementById('b-father-notes').value,
          tests: fTestsRaw
        },
        mother: {
          name: document.getElementById('b-mother-name').value,
          title: document.getElementById('b-mother-title').value,
          image: document.getElementById('b-mother-image').value,
          notes: document.getElementById('b-mother-notes').value,
          tests: mTestsRaw
        }
      }
    };

    try {
      const res = await fetch('/api/admin/breeds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(breedPayload)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        this.closeBreedEditor();
        this.showToast(data.message, 'success');
        this.markUnpublished();
        await this.loadBreeds();
        this.renderBreedsList();
        this.reloadLiveWebPreview();
      } else {
        alert(data.error || 'Error al guardar raza');
      }
    } catch (err) {
      alert('Error de conexión');
    }
  },

  async deleteBreed(id) {
    const b = this.breeds.find(item => item.id === id);
    if (!confirm(`¿Estás seguro de que deseas eliminar permanentemente la raza "${b ? b.name : id}"?`)) return;

    try {
      const res = await fetch(`/api/admin/breeds/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        this.showToast('Raza eliminada correctamente', 'success');
        this.markUnpublished();
        await this.loadBreeds();
        this.renderBreedsList();
      } else {
        alert(data.error || 'Error al eliminar');
      }
    } catch (err) {
      alert('Error de conexión');
    }
  },

  // ------------------- 3. VISUAL EDITOR (SECTIONS) -------------------
  renderSectionsList() {
    const container = document.getElementById('sections-list-container');
    if (!container) return;

    container.innerHTML = this.sections.map((sec, idx) => {
      const isFirst = idx === 0;
      const isLast = idx === this.sections.length - 1;
      const isVis = sec.is_visible ? true : false;

      return `
        <div class="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-xs transition hover:shadow-md" data-section-id="${sec.id}">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-100">
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-full bg-stone-100 font-bold text-stone-600 text-xs flex items-center justify-center">
                ${sec.order_index}
              </span>
              <div>
                <h3 class="text-base font-black text-stone-900">${sec.name}</h3>
                <span class="text-[11px] font-mono text-stone-400">ID: #${sec.id}</span>
              </div>
            </div>

            <!-- Controls: Order and Visibility Toggle -->
            <div class="flex items-center gap-2">
              <div class="flex items-center bg-stone-100 rounded-xl p-1 gap-1">
                <button onclick="CMS.moveSection('${sec.id}', -1)" ${isFirst ? 'disabled' : ''} class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-stone-700 hover:bg-white disabled:opacity-30 disabled:pointer-events-none transition" title="Subir sección">
                  ▲
                </button>
                <button onclick="CMS.moveSection('${sec.id}', 1)" ${isLast ? 'disabled' : ''} class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-stone-700 hover:bg-white disabled:opacity-30 disabled:pointer-events-none transition" title="Bajar sección">
                  ▼
                </button>
              </div>

              <label class="inline-flex items-center cursor-pointer bg-stone-100 px-3 py-1.5 rounded-xl">
                <input type="checkbox" onchange="CMS.toggleSectionVisibility('${sec.id}', this.checked)" ${isVis ? 'checked' : ''} class="sr-only peer">
                <div class="w-9 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-600 relative"></div>
                <span class="ml-2 text-xs font-bold text-stone-700">${isVis ? 'Visible' : 'Oculta'}</span>
              </label>
            </div>
          </div>

          <!-- Section Editable Fields Form -->
          <div class="space-y-3">
            ${this.renderSectionFields(sec)}
          </div>

          <div class="pt-4 mt-3 border-t border-stone-100 flex justify-end">
            <button onclick="CMS.saveSectionData('${sec.id}')" class="bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-5 rounded-xl text-xs transition shadow-xs flex items-center gap-1.5">
              💾 Guardar Sección
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  renderSectionFields(sec) {
    const d = sec.data || {};
    if (sec.id === 'announcement_bar') {
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="sm:col-span-2">
            <label class="block text-xs font-bold text-stone-700 mb-1">Texto del Aviso Superior:</label>
            <input type="text" id="sec-field-${sec.id}-text" value="${d.text || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Horario:</label>
            <input type="text" id="sec-field-${sec.id}-schedule" value="${d.schedule || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Teléfono:</label>
            <input type="text" id="sec-field-${sec.id}-phone" value="${d.phone || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
        </div>
      `;
    } else if (sec.id === 'hero') {
      return `
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Insignia / Badge Superior:</label>
            <input type="text" id="sec-field-${sec.id}-badge" value="${d.badge || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">Título Principal (H1):</label>
              <input type="text" id="sec-field-${sec.id}-title" value="${d.title || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
            </div>
            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">Frase Destacada (en color):</label>
              <input type="text" id="sec-field-${sec.id}-title_highlight" value="${d.title_highlight || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm font-bold text-amber-800">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Descripción / Subtítulo Hero:</label>
            <textarea id="sec-field-${sec.id}-description" rows="2" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">${d.description || ''}</textarea>
          </div>
        </div>
      `;
    } else if (sec.id === 'breeds_catalog') {
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Título de la Sección:</label>
            <input type="text" id="sec-field-${sec.id}-title" value="${d.title || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Insignia / Badge:</label>
            <input type="text" id="sec-field-${sec.id}-badge" value="${d.badge || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
          <div class="sm:col-span-2">
            <label class="block text-xs font-bold text-stone-700 mb-1">Subtítulo Explicativo:</label>
            <input type="text" id="sec-field-${sec.id}-description" value="${d.description || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
        </div>
      `;
    } else if (sec.id === 'ethics_guarantee' || sec.id === 'contacto') {
      return `
        <div class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">Título de la Sección:</label>
              <input type="text" id="sec-field-${sec.id}-title" value="${d.title || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
            </div>
            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">Insignia / Badge:</label>
              <input type="text" id="sec-field-${sec.id}-badge" value="${d.badge || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Descripción:</label>
            <textarea id="sec-field-${sec.id}-description" rows="2" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">${d.description || ''}</textarea>
          </div>
        </div>
      `;
    } else if (sec.id === 'about_us') {
      return `
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Título:</label>
            <input type="text" id="sec-field-${sec.id}-title" value="${d.title || ''}" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">
          </div>
          <div>
            <label class="block text-xs font-bold text-stone-700 mb-1">Descripción:</label>
            <textarea id="sec-field-${sec.id}-description" rows="3" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-sm">${d.description || ''}</textarea>
          </div>
        </div>
      `;
    } else {
      // Generic JSON view / textarea
      return `
        <div>
          <label class="block text-xs font-bold text-stone-700 mb-1">Contenido de la Sección (JSON):</label>
          <textarea id="sec-field-${sec.id}-json" rows="4" class="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs font-mono">${JSON.stringify(d, null, 2)}</textarea>
        </div>
      `;
    }
  },

  async toggleSectionVisibility(secId, isVisible) {
    const sec = this.sections.find(s => s.id === secId);
    if (!sec) return;
    sec.is_visible = isVisible ? 1 : 0;

    try {
      const res = await fetch(`/api/admin/sections/${secId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_visible: sec.is_visible })
      });
      if (res.ok) {
        this.showToast(`Sección ${isVisible ? 'visible' : 'oculta en la web'}`, 'info');
        this.markUnpublished();
      }
    } catch (e) {
      alert('Error de conexión');
    }
  },

  async moveSection(secId, delta) {
    const idx = this.sections.findIndex(s => s.id === secId);
    if (idx === -1) return;
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= this.sections.length) return;

    // Swap
    const temp = this.sections[idx];
    this.sections[idx] = this.sections[targetIdx];
    this.sections[targetIdx] = temp;

    const ids = this.sections.map(s => s.id);
    try {
      const res = await fetch('/api/admin/sections/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids })
      });
      if (res.ok) {
        this.showToast('Orden actualizado', 'info');
        this.markUnpublished();
        await this.loadSections();
        this.renderSectionsList();
      }
    } catch (e) {
      alert('Error al reordenar');
    }
  },

  async saveSectionData(secId) {
    const sec = this.sections.find(s => s.id === secId);
    if (!sec) return;

    let updatedData = { ...sec.data };

    if (sec.id === 'announcement_bar') {
      updatedData.text = document.getElementById(`sec-field-${sec.id}-text`)?.value || '';
      updatedData.schedule = document.getElementById(`sec-field-${sec.id}-schedule`)?.value || '';
      updatedData.phone = document.getElementById(`sec-field-${sec.id}-phone`)?.value || '';
    } else if (sec.id === 'hero') {
      updatedData.badge = document.getElementById(`sec-field-${sec.id}-badge`)?.value || '';
      updatedData.title = document.getElementById(`sec-field-${sec.id}-title`)?.value || '';
      updatedData.title_highlight = document.getElementById(`sec-field-${sec.id}-title_highlight`)?.value || '';
      updatedData.description = document.getElementById(`sec-field-${sec.id}-description`)?.value || '';
    } else if (sec.id === 'breeds_catalog') {
      updatedData.title = document.getElementById(`sec-field-${sec.id}-title`)?.value || '';
      updatedData.badge = document.getElementById(`sec-field-${sec.id}-badge`)?.value || '';
      updatedData.description = document.getElementById(`sec-field-${sec.id}-description`)?.value || '';
    } else if (sec.id === 'ethics_guarantee' || sec.id === 'contacto') {
      updatedData.title = document.getElementById(`sec-field-${sec.id}-title`)?.value || '';
      updatedData.badge = document.getElementById(`sec-field-${sec.id}-badge`)?.value || '';
      updatedData.description = document.getElementById(`sec-field-${sec.id}-description`)?.value || '';
    } else if (sec.id === 'about_us') {
      updatedData.title = document.getElementById(`sec-field-${sec.id}-title`)?.value || '';
      updatedData.description = document.getElementById(`sec-field-${sec.id}-description`)?.value || '';
    } else {
      const jsonStr = document.getElementById(`sec-field-${sec.id}-json`)?.value;
      try {
        updatedData = JSON.parse(jsonStr);
      } catch (err) {
        alert('JSON inválido en el campo de la sección');
        return;
      }
    }

    try {
      const res = await fetch(`/api/admin/sections/${secId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: updatedData })
      });
      const d = await res.json();
      if (res.ok && d.success) {
        this.showToast(d.message, 'success');
        this.markUnpublished();
        await this.loadSections();
        this.renderSectionsList();
      } else {
        alert(d.error || 'Error al guardar sección');
      }
    } catch (e) {
      alert('Error de conexión');
    }
  },

  // ------------------- 4. MEDIA LIBRARY -------------------
  renderMediaGrid() {
    const grid = document.getElementById('media-grid-container');
    if (!grid) return;

    if (this.media.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-12 text-stone-400">
          <div class="text-4xl mb-2">📷</div>
          <p class="font-bold text-stone-600">No hay fotos en la biblioteca multimedia</p>
          <p class="text-xs text-stone-400 mt-1">Sube fotos directamente desde tu iPhone, Android o PC</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = this.media.map(m => `
      <div class="group relative bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-md transition">
        <div class="h-36 bg-stone-50 overflow-hidden relative flex items-center justify-center p-2">
          <img src="${resolveAssetUrl(m.url)}" alt="${m.alt_text || m.filename}" class="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xs" onerror="this.src='../img/padres/padre_01.png'">
          <div class="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button onclick="CMS.copyMediaUrl('/${m.url}')" class="p-2 rounded-xl bg-white/90 text-stone-900 hover:bg-white text-xs font-bold transition shadow" title="Copiar URL">
              📋 Copiar
            </button>
            <button onclick="CMS.deleteMedia(${m.id})" class="p-2 rounded-xl bg-rose-600/90 text-white hover:bg-rose-600 text-xs font-bold transition shadow" title="Eliminar">
              🗑️
            </button>
          </div>
        </div>
        <div class="p-2.5">
          <p class="text-xs font-bold text-stone-800 truncate" title="${m.original_name}">${m.original_name}</p>
          <p class="text-[10px] text-stone-400 mt-0.5">${(m.size_bytes / 1024).toFixed(1)} KB | ${m.category || 'general'}</p>
        </div>
      </div>
    `).join('');
  },

  async handleMediaUpload(files) {
    if (!files || files.length === 0) return;

    const fd = new FormData();
    for (let i = 0; i < files.length; i++) {
      fd.append('file', files[i]);
    }

    const uploadIndicator = document.getElementById('upload-indicator');
    if (uploadIndicator) uploadIndicator.classList.remove('hidden');

    try {
      const res = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: fd
      });
      const data = await res.json();

      if (res.ok && data.success) {
        this.showToast(data.message, 'success');
        await this.loadMedia();
        this.renderMediaGrid();

        // If media picker modal is open, refresh it too
        if (!document.getElementById('media-picker-modal').classList.contains('hidden')) {
          this.renderMediaPickerGrid();
        }
      } else {
        alert(data.error || 'Error al subir imagen');
      }
    } catch (e) {
      alert('Error al conectar para subir archivo');
    } finally {
      if (uploadIndicator) uploadIndicator.classList.add('hidden');
    }
  },

  copyMediaUrl(url) {
    navigator.clipboard.writeText(url).then(() => {
      this.showToast('URL de imagen copiada al portapapeles', 'info');
    }).catch(() => {
      prompt('Copia la URL de la imagen:', url);
    });
  },

  async deleteMedia(id) {
    if (!confirm('¿Seguro que deseas eliminar esta imagen de la biblioteca?')) return;
    try {
      const res = await fetch(`/api/admin/media/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        this.showToast('Imagen eliminada', 'info');
        await this.loadMedia();
        this.renderMediaGrid();
      } else {
        alert(data.error || 'Error al eliminar');
      }
    } catch (e) {
      alert('Error de conexión');
    }
  },

  // ------------------- MEDIA PICKER MODAL (for Form Inputs) -------------------
  openMediaPicker(targetInputId) {
    this.activeMediaTargetInput = targetInputId;
    const modal = document.getElementById('media-picker-modal');
    modal.classList.remove('hidden');
    this.renderMediaPickerGrid();
  },

  closeMediaPicker() {
    document.getElementById('media-picker-modal').classList.add('hidden');
    this.activeMediaTargetInput = null;
  },

  renderMediaPickerGrid() {
    const container = document.getElementById('media-picker-grid');
    if (!container) return;

    container.innerHTML = this.media.map(m => `
      <div onclick="CMS.selectMediaForInput('${m.url}')" class="cursor-pointer group relative bg-stone-100 rounded-2xl overflow-hidden border-2 border-transparent hover:border-amber-600 transition shadow-xs">
        <div class="h-28 bg-stone-50 overflow-hidden flex items-center justify-center p-1.5">
          <img src="${resolveAssetUrl(m.url)}" alt="${m.original_name}" class="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform drop-shadow-xs">
        </div>
        <p class="text-[11px] font-bold text-stone-700 p-1.5 truncate text-center">${m.original_name}</p>
      </div>
    `).join('');
  },

  selectMediaForInput(url) {
    if (this.activeMediaTargetInput === '__gutenberg_replace__') {
      if (GUTENBERG.activeImg) {
        const fullUrl = url.startsWith('/') || url.startsWith('http') ? url : '/' + url;
        GUTENBERG.activeImg.src = fullUrl;
        GUTENBERG.syncActiveCanvas();
        this.showToast('Fotografía reemplazada con éxito', 'success');
      }
    } else if (this.activeMediaTargetInput) {
      const input = document.getElementById(this.activeMediaTargetInput);
      if (input) {
        input.value = url;
        this.showToast('Imagen seleccionada', 'success');
      }
    }
    this.closeMediaPicker();
  },

  // ------------------- 5. SEO & METADATOS -------------------
  renderSEO() {
    const s = this.settings || {};
    document.getElementById('seo-site-title').value = s.site_title || '';
    document.getElementById('seo-meta-title').value = s.meta_title || '';
    document.getElementById('seo-meta-desc').value = s.meta_description || '';
    document.getElementById('seo-og-image').value = s.og_image || '';

    this.updateGooglePreview();
  },

  updateGooglePreview() {
    const siteTitle = document.getElementById('seo-site-title')?.value || 'Torres Murcia';
    const title = document.getElementById('seo-meta-title')?.value || 'Torres Murcia – 613 633 421';
    const desc = document.getElementById('seo-meta-desc')?.value || 'Con más de 20 años de experiencia, en Torres Murcia compartimos nuestra dedicación y conocimiento para ayudarte a cuidar, entender y disfrutar de la maravillosa ...';
    
    const siteEl = document.getElementById('google-preview-site');
    if (siteEl) siteEl.textContent = siteTitle;
    const titleEl = document.getElementById('google-preview-title');
    if (titleEl) titleEl.textContent = title;
    const descEl = document.getElementById('google-preview-desc');
    if (descEl) {
      descEl.textContent = desc.length > 155 ? desc.substring(0, 155) + ' ...' : desc;
    }
  },

  async saveSEO(e) {
    if (e) e.preventDefault();
    const updated = {
      ...this.settings,
      site_title: document.getElementById('seo-site-title').value,
      meta_title: document.getElementById('seo-meta-title').value,
      meta_description: document.getElementById('seo-meta-desc').value,
      og_image: document.getElementById('seo-og-image').value
    };

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        this.settings = updated;
        this.showToast('Configuración SEO guardada', 'success');
        this.markUnpublished();
      }
    } catch (e) {
      alert('Error al guardar SEO');
    }
  },

  // ------------------- 6. GENERAL SETTINGS & SECURITY -------------------
  renderSettings() {
    const s = this.settings || {};
    document.getElementById('set-phone').value = s.phone || '';
    document.getElementById('set-whatsapp').value = s.whatsapp || '';
    document.getElementById('set-schedule').value = s.schedule || '';
    document.getElementById('set-address').value = s.address || '';
    document.getElementById('set-email').value = s.email || '';
  },

  async saveSettings(e) {
    if (e) e.preventDefault();
    const updated = {
      ...this.settings,
      phone: document.getElementById('set-phone').value,
      phone_clean: document.getElementById('set-phone').value.replace(/\s+/g, ''),
      whatsapp: document.getElementById('set-whatsapp').value,
      schedule: document.getElementById('set-schedule').value,
      address: document.getElementById('set-address').value,
      email: document.getElementById('set-email').value
    };

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        this.settings = updated;
        this.showToast('Ajustes generales actualizados con éxito', 'success');
        this.markUnpublished();
      }
    } catch (e) {
      alert('Error al guardar ajustes');
    }
  },

  async changePassword(e) {
    if (e) e.preventDefault();
    const current_password = document.getElementById('pw-current').value;
    const new_password = document.getElementById('pw-new').value;
    const confirm_password = document.getElementById('pw-confirm').value;

    if (new_password !== confirm_password) {
      alert('La confirmación de la contraseña no coincide.');
      return;
    }

    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current_password, new_password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        this.showToast('Contraseña cambiada con éxito', 'success');
        document.getElementById('pw-current').value = '';
        document.getElementById('pw-new').value = '';
        document.getElementById('pw-confirm').value = '';
      } else {
        alert(data.error || 'Error al cambiar contraseña');
      }
    } catch (e) {
      alert('Error de conexión');
    }
  },

  // ------------------- RESPONSIVE DEVICE PREVIEW -------------------
  openDevicePreview(device = 'iphone') {
    const modal = document.getElementById('preview-modal');
    const frame = document.getElementById('preview-iframe');
    const container = document.getElementById('preview-frame-container');

    modal.classList.remove('hidden');
    frame.src = '/?preview=' + Date.now();

    this.setDevicePreviewSize(device);
  },

  setDevicePreviewSize(device) {
    const container = document.getElementById('preview-frame-container');
    const buttons = document.querySelectorAll('[data-device-btn]');
    buttons.forEach(b => {
      if (b.getAttribute('data-device-btn') === device) {
        b.classList.add('bg-amber-600', 'text-white');
        b.classList.remove('bg-stone-800', 'text-stone-300');
      } else {
        b.classList.remove('bg-amber-600', 'text-white');
        b.classList.add('bg-stone-800', 'text-stone-300');
      }
    });

    if (device === 'iphone') {
      container.style.width = '390px';
      container.style.height = '844px';
      container.style.borderRadius = '44px';
      container.style.border = '12px solid #292524';
    } else if (device === 'ipad') {
      container.style.width = '768px';
      container.style.height = '900px';
      container.style.borderRadius = '28px';
      container.style.border = '12px solid #292524';
    } else {
      container.style.width = '100%';
      container.style.height = '90vh';
      container.style.borderRadius = '16px';
      container.style.border = '2px solid #44403c';
    }
  },

  closeDevicePreview() {
    const modal = document.getElementById('preview-modal');
    const frame = document.getElementById('preview-iframe');
    frame.src = 'about:blank';
    modal.classList.add('hidden');
  },

  // ------------------- 7. CONSULTAS / LEADS -------------------
  async loadLeads() {
    try {
      const res = await fetch('/api/admin/leads');
      if (res.ok) {
        const data = await res.json();
        this.renderLeads(data.leads || []);
      } else if (res.status === 401) {
        this.showToast('Sesión expirada. Recarga la página.', 'error');
      }
    } catch (e) {
      console.error('Error loading leads:', e);
    }
  },

  renderLeads(leads) {
    const container = document.getElementById('leads-container');
    if (!container) return;

    if (!leads || leads.length === 0) {
      container.innerHTML = `
        <div class="text-center py-16 text-stone-400">
          <div class="text-5xl mb-3">💬</div>
          <p class="font-bold text-stone-600 text-sm">No hay consultas recibidas todavía</p>
          <p class="text-xs text-stone-400 mt-1">Las solicitudes enviadas desde la web aparecerán aquí</p>
        </div>
      `;
      return;
    }

    container.innerHTML = leads.map(lead => {
      const date = lead.created_at ? new Date(lead.created_at).toLocaleString('es-ES') : '';
      const isNew = lead.status === 'nuevo';
      const statusBadge = isNew
        ? '<span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">🔔 Nueva</span>'
        : '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 border border-stone-200">Leída</span>';

      return `
        <div class="bg-white rounded-3xl border ${isNew ? 'border-amber-300 shadow-sm' : 'border-stone-200/80 shadow-xs'} p-5 transition hover:shadow-md">
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-lg font-bold shrink-0">
                ${lead.name ? lead.name[0].toUpperCase() : '?'}
              </div>
              <div>
                <h4 class="text-sm font-black text-stone-900">${lead.name || 'Sin nombre'}</h4>
                <p class="text-[11px] text-stone-500">${date}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              ${statusBadge}
              ${isNew ? `<button onclick="CMS.markLeadRead(${lead.id})" class="px-3 py-1 rounded-xl text-[10px] font-bold bg-stone-100 hover:bg-stone-200 text-stone-700 transition">✓ Marcar leída</button>` : ''}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mb-3">
            ${lead.phone ? `
            <a href="tel:${lead.phone.replace(/\s/g,'')}" class="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-2 rounded-xl font-bold hover:bg-emerald-100 transition">
              📞 ${lead.phone}
            </a>` : ''}
            ${lead.email ? `
            <a href="mailto:${lead.email}" class="flex items-center gap-2 bg-blue-50 text-blue-800 px-3 py-2 rounded-xl font-bold hover:bg-blue-100 transition truncate">
              ✉️ ${lead.email}
            </a>` : ''}
            ${lead.breed_interest ? `
            <div class="flex items-center gap-2 bg-amber-50 text-amber-800 px-3 py-2 rounded-xl font-bold">
              🐶 ${lead.breed_interest}
            </div>` : ''}
          </div>

          ${lead.message ? `
          <div class="bg-stone-50 rounded-2xl p-3 text-xs text-stone-700 leading-relaxed border border-stone-100">
            "${lead.message}"
          </div>` : ''}

          <div class="mt-3 flex gap-2">
            ${lead.phone ? `
            <a href="https://wa.me/34${lead.phone.replace(/[\s\-\+34]/g,'').replace(/^0/,'')}" target="_blank"
               class="flex-1 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition">
              💬 WhatsApp
            </a>` : ''}
            ${lead.phone ? `
            <a href="tel:${lead.phone.replace(/\s/g,'')}"
               class="flex-1 text-center bg-stone-900 hover:bg-black text-white font-bold py-2 px-4 rounded-xl text-xs transition">
              📞 Llamar
            </a>` : ''}
          </div>
        </div>
      `;
    }).join('');
  },

  async markLeadRead(id) {
    try {
      await fetch('/api/admin/leads/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'leido' })
      });
      this.showToast('Consulta marcada como leída', 'info');
      this.loadLeads();
    } catch (e) {
      console.error(e);
    }
  },

  // ------------------- PAGES & GUTENBERG INTEGRATION -------------------
  async loadPages() {
    try {
      const res = await fetch('/api/admin/pages');
      if (res.ok) {
        const d = await res.json();
        this.pages = d.pages || [];
      }
    } catch (e) {
      console.error('Error loading pages', e);
    }
  },

  renderPages() {
    const tabsBar = document.getElementById('pages-tabs-bar');
    if (!tabsBar) return;

    if (this.pages.length === 0) {
      tabsBar.innerHTML = `<span class="text-xs text-stone-400">No hay páginas creadas aún.</span>`;
      return;
    }

    tabsBar.innerHTML = this.pages.map(p => {
      const isSelected = p.slug === this.currentPageSlug;
      return `
        <button onclick="CMS.selectPage('${p.slug}')" class="px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${isSelected ? 'bg-stone-900 text-white shadow-xs' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}">
          <span>📄</span>
          <span>${p.title}</span>
        </button>
      `;
    }).join('');

    if (this.currentPageSlug) {
      this.selectPage(this.currentPageSlug, false);
    }
  },

  async selectPage(slug, reRenderTabs = true) {
    this.currentPageSlug = slug;
    if (reRenderTabs) this.renderPages();

    const titleInput = document.getElementById('current-page-title');
    const slugInput = document.getElementById('current-page-slug');
    const container = document.getElementById('gutenberg-blocks-area');
    if (!container) return;

    try {
      const res = await fetch(`/api/admin/pages/${slug}`);
      if (!res.ok) return;
      const data = await res.json();
      const page = data.page || {};

      if (titleInput) titleInput.value = page.title || '';
      if (slugInput) slugInput.value = page.slug || '';

      const blocks = page.blocks || [];
      this.renderGutenbergBlocks(container, blocks);
    } catch (e) {
      console.error('Error loading page details', e);
    }
  },

  renderGutenbergBlocks(container, blocks) {
    container.innerHTML = '';
    if (!blocks || blocks.length === 0) {
      blocks = [
        { type: 'heading', text: 'Título de la Página' },
        { type: 'paragraph', text: 'Escribe aquí tu contenido...' }
      ];
    }

    blocks.forEach((b, idx) => {
      const blockEl = document.createElement('div');
      blockEl.className = 'gutenberg-block relative bg-white p-4 rounded-2xl border border-stone-200/90 shadow-xs hover:border-amber-500 transition group';
      blockEl.dataset.blockIndex = idx;
      blockEl.dataset.blockType = b.type;

      if (b.type === 'heading') {
        blockEl.innerHTML = `<h2 class="text-xl sm:text-2xl font-black text-stone-900 focus:outline-none p-2 rounded-xl" contenteditable="true">${b.text || ''}</h2>`;
      } else if (b.type === 'paragraph') {
        blockEl.innerHTML = `<p class="text-sm text-stone-700 leading-relaxed focus:outline-none p-2 rounded-xl" contenteditable="true">${b.text || ''}</p>`;
      } else if (b.type === 'image') {
        const filterStyle = b.filter && b.filter !== 'none' ? `filter: ${b.filter};` : '';
        const aspectStyle = b.aspectRatio ? `aspect-ratio: ${b.aspectRatio.replace(':', '/')}; object-fit: cover;` : '';
        const alignClass = b.align === 'left' ? 'text-left' : b.align === 'right' ? 'text-right' : 'text-center';
        blockEl.className += ` ${alignClass}`;
        blockEl.innerHTML = `
          <figure class="inline-block max-w-full">
            <img src="${b.url || '../img/padres/padre_01.png'}" alt="${b.alt || 'Torres Murcia'}" class="gutenberg-img max-h-80 w-auto rounded-2xl shadow-sm cursor-pointer transition" style="${filterStyle} ${aspectStyle}">
            ${b.caption ? `<figcaption class="mt-2 text-xs text-stone-500 font-medium text-center focus:outline-none" contenteditable="true">${b.caption}</figcaption>` : ''}
          </figure>
        `;
      } else if (b.type === 'gallery') {
        const imgs = b.images || [];
        blockEl.innerHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${imgs.map(im => `
              <div class="space-y-1 bg-stone-50 p-1.5 rounded-xl flex flex-col items-center justify-center">
                <img src="${im.url}" class="gutenberg-img h-36 max-w-full object-contain rounded-xl shadow-xs cursor-pointer">
                ${im.caption ? `<p class="text-[11px] text-stone-500 text-center truncate" contenteditable="true">${im.caption}</p>` : ''}
              </div>
            `).join('')}
          </div>
        `;
      } else if (b.type === 'button') {
        blockEl.innerHTML = `
          <div class="text-center py-2">
            <a href="${b.url || 'https://wa.me/34613633421'}" target="_blank" class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-700 text-white font-extrabold text-sm shadow hover:bg-amber-800 transition">
              <span>💬</span> <span contenteditable="true">${b.text || 'Contactar por WhatsApp'}</span>
            </a>
          </div>
        `;
      }

      container.appendChild(blockEl);
      GUTENBERG.bindBlockEvents(blockEl);

      // Add Inserter Prompt Row below each block ("Teclea / para elegir un bloque")
      const promptRow = document.createElement('div');
      promptRow.className = 'gutenberg-prompt-row my-3 py-2 px-3 border border-dashed border-stone-200 rounded-xl hover:border-amber-500 transition cursor-pointer flex items-center gap-3 text-stone-400 hover:text-stone-700 bg-white/40 select-none';
      promptRow.onclick = () => GUTENBERG.openBlockPicker(idx + 1);
      promptRow.innerHTML = `
        <div class="w-5 h-5 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs font-bold shadow-xs hover:bg-amber-600">+</div>
        <span class="font-serif italic text-xs text-stone-400">Teclea <span class="font-mono text-stone-600 font-bold">/</span> para elegir un bloque</span>
      `;
      container.appendChild(promptRow);
    });
  },

  setSectionsViewMode(mode) {
    this.sectionsMode = mode;
    const lView = document.getElementById('sections-liveweb-view');
    const gView = document.getElementById('sections-gutenberg-view');
    const cView = document.getElementById('sections-list-container');
    const btnL = document.getElementById('btn-sec-mode-liveweb');
    const btnG = document.getElementById('btn-sec-mode-gutenberg');
    const btnC = document.getElementById('btn-sec-mode-cards');

    const activeCls = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-stone-900 shadow-xs transition';
    const inactiveCls = 'px-3.5 py-1.5 rounded-xl text-xs font-bold text-stone-600 hover:text-stone-900 transition';

    lView?.classList.add('hidden');
    gView?.classList.add('hidden');
    cView?.classList.add('hidden');
    if (btnL) btnL.className = inactiveCls;
    if (btnG) btnG.className = inactiveCls;
    if (btnC) btnC.className = inactiveCls;

    if (mode === 'liveweb') {
      lView?.classList.remove('hidden');
      if (btnL) btnL.className = activeCls;
    } else if (mode === 'gutenberg') {
      gView?.classList.remove('hidden');
      if (btnG) btnG.className = activeCls;
      this.renderSectionsGutenbergCanvas();
    } else {
      cView?.classList.remove('hidden');
      if (btnC) btnC.className = activeCls;
    }
  },

  reloadLiveWebPreview() {
    const iframe = document.getElementById('cms-live-web-iframe');
    if (iframe) {
      iframe.src = '../index.html?edit=1&embed=1&t=' + Date.now();
    }
  },

  async saveLiveWebSections() {
    const iframe = document.getElementById('cms-live-web-iframe');
    if (!iframe || !iframe.contentWindow || typeof iframe.contentWindow.collectLiveEdits !== 'function') {
      this.showToast('Espera a que cargue la vista previa de la web.', 'info');
      return;
    }
    const collected = iframe.contentWindow.collectLiveEdits();
    if (!collected || Object.keys(collected).length === 0) return;

    this.showToast('Guardando cambios de la web...', 'info');
    let savedCount = 0;
    for (const [secId, dataObj] of Object.entries(collected)) {
      const sec = this.sections.find(s => s.id === secId);
      if (!sec) continue;
      const mergedData = { ...(sec.data || {}), ...dataObj };
      sec.data = mergedData;
      try {
        const res = await fetch(`/api/admin/sections/${secId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: mergedData })
        });
        if (res.ok) savedCount++;
      } catch (e) {}
    }

    if (savedCount > 0) {
      this.markUnpublished();
      await this.loadSections();
      this.renderSectionsList();
      this.showToast(`✅ ${savedCount} secciones guardadas. Pulsa PUBLICAR para aplicar en la web.`, 'success');
    } else {
      this.showToast('No se pudieron guardar los cambios.', 'error');
    }
  },

  renderSectionsGutenbergCanvas() {
    const canvas = document.getElementById('sections-gutenberg-canvas');
    if (!canvas) return;

    canvas.innerHTML = '';
    this.sections.forEach(sec => {
      const d = sec.data || {};
      const secEl = document.createElement('div');
      secEl.className = 'gutenberg-block p-5 rounded-3xl border border-stone-200/90 bg-stone-50/50 space-y-4 hover:border-amber-500 transition';
      secEl.dataset.sectionId = sec.id;

      if (sec.id === 'hero') {
        secEl.innerHTML = `
          <div class="flex items-center justify-between border-b border-stone-200 pb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">Sección Hero Banner (#hero)</span>
            <span class="text-xs text-stone-400">ID: ${sec.id}</span>
          </div>
          <div class="space-y-3">
            <span class="inline-block text-xs font-bold px-3 py-1 bg-amber-100 text-amber-900 rounded-full" contenteditable="true" id="g-sec-hero-badge">${d.badge || ''}</span>
            <h1 class="text-2xl font-black text-stone-900" contenteditable="true" id="g-sec-hero-title">${d.title || ''}</h1>
            <p class="text-sm font-bold text-amber-800" contenteditable="true" id="g-sec-hero-highlight">${d.title_highlight || ''}</p>
            <p class="text-sm text-stone-700 leading-relaxed" contenteditable="true" id="g-sec-hero-desc">${d.description || ''}</p>
            <figure class="pt-2">
              <div class="bg-stone-50 rounded-2xl p-2 flex items-center justify-center border border-stone-200/60">
                <img src="../img/padres/padre_01.png" alt="Torres Murcia" class="gutenberg-img max-h-64 max-w-full w-auto object-contain rounded-xl shadow-xs cursor-pointer">
              </div>
              <figcaption class="mt-1.5 text-xs text-stone-400 text-center" contenteditable="true">Haz clic en la foto para abrir las opciones de recorte, filtros o reemplazar</figcaption>
            </figure>
          </div>
        `;
      } else if (sec.id === 'about_us' || sec.id === 'ethics_guarantee') {
        secEl.innerHTML = `
          <div class="flex items-center justify-between border-b border-stone-200 pb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">${sec.name}</span>
            <span class="text-xs text-stone-400">ID: ${sec.id}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div class="space-y-2">
              <span class="inline-block text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full" contenteditable="true">${d.badge || ''}</span>
              <h2 class="text-xl font-black text-stone-900" contenteditable="true">${d.title || ''}</h2>
              <p class="text-xs text-stone-700 leading-relaxed" contenteditable="true">${d.description || ''}</p>
            </div>
            <div class="bg-stone-50 rounded-2xl p-2 flex items-center justify-center border border-stone-200/60">
              <img src="../img/padres/padre_02.png" alt="Torres Murcia" class="gutenberg-img max-h-52 max-w-full w-auto object-contain rounded-xl shadow-xs cursor-pointer">
            </div>
          </div>
        `;
      } else if (sec.id === 'contacto') {
        secEl.innerHTML = `
          <div class="flex items-center justify-between border-b border-stone-200 pb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">Contacto Directo (WhatsApp y Redes)</span>
            <span class="text-xs text-stone-400">ID: ${sec.id}</span>
          </div>
          <div class="space-y-2">
            <span class="inline-block text-xs font-bold px-3 py-1 bg-amber-100 text-amber-900 rounded-full" contenteditable="true">${d.badge || ''}</span>
            <h2 class="text-xl font-black text-stone-900" contenteditable="true">${d.title || ''}</h2>
            <p class="text-xs text-stone-700 leading-relaxed" contenteditable="true">${d.description || ''}</p>
            <div class="flex flex-wrap gap-2 pt-2 text-[11px] font-bold">
              <span class="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800">💬 WhatsApp 613 633 421</span>
              <span class="px-3 py-1.5 rounded-xl bg-pink-100 text-pink-800">📸 Instagram @perroslastorres</span>
              <span class="px-3 py-1.5 rounded-xl bg-stone-200 text-stone-800">🎵 TikTok @perroslastorres</span>
              <span class="px-3 py-1.5 rounded-xl bg-red-100 text-red-800">▶️ YouTube @torresmurcia</span>
            </div>
          </div>
        `;
      } else {
        secEl.innerHTML = `
          <div class="flex items-center justify-between border-b border-stone-200 pb-2">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-800">${sec.name}</span>
            <span class="text-xs text-stone-400">ID: ${sec.id}</span>
          </div>
          <div class="space-y-2">
            <h3 class="text-lg font-bold text-stone-900" contenteditable="true">${d.title || sec.name}</h3>
            <p class="text-xs text-stone-600" contenteditable="true">${d.description || ''}</p>
          </div>
        `;
      }

      canvas.appendChild(secEl);
      GUTENBERG.bindBlockEvents(secEl);
    });
  },

  async saveAllGutenbergSections() {
    this.showToast('Guardando cambios visuales...', 'info');
    // Read hero updates
    const heroSec = this.sections.find(s => s.id === 'hero');
    if (heroSec) {
      const bEl = document.getElementById('g-sec-hero-badge');
      const tEl = document.getElementById('g-sec-hero-title');
      const hEl = document.getElementById('g-sec-hero-highlight');
      const dEl = document.getElementById('g-sec-hero-desc');
      if (bEl) heroSec.data.badge = bEl.textContent.trim();
      if (tEl) heroSec.data.title = tEl.textContent.trim();
      if (hEl) heroSec.data.title_highlight = hEl.textContent.trim();
      if (dEl) heroSec.data.description = dEl.textContent.trim();

      await fetch(`/api/admin/sections/hero`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: heroSec.data })
      });
    }

    this.showToast('Todos los cambios visuales guardados correctamente', 'success');
    this.markUnpublished();
  }
};

// ==================== GUTENBERG BLOCK & PHOTO ENGINE ====================
const GUTENBERG = {
  activeBlock: null,
  activeImg: null,
  activeBlockIndex: -1,
  activeInsertIndex: -1,
  copiedStyles: null,
  copiedBlock: null,
  isLocked: false,

  init() {
    this.setupListeners();
    this.setupKeyboardShortcuts();
  },

  setupListeners() {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#gutenberg-toolbar') &&
          !e.target.closest('#gutenberg-context-menu') &&
          !e.target.closest('#gutenberg-filter-popover') &&
          !e.target.closest('#gutenberg-crop-popover') &&
          !e.target.closest('#gutenberg-link-popover') &&
          !e.target.closest('#gutenberg-align-popover') &&
          !e.target.closest('.gutenberg-block') &&
          !e.target.closest('.gutenberg-img')) {
        this.hidePopovers();
        this.hideToolbar();
      }
    });

    window.addEventListener('scroll', () => this.updateToolbarPosition(), { passive: true });
    window.addEventListener('resize', () => this.updateToolbarPosition());
  },

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const inInput = e.target.tagName === 'INPUT' || (e.target.tagName === 'TEXTAREA' && e.target.id !== 'gutenberg-html-textarea');
      
      // Ctrl+C
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && !inInput && this.activeBlock) {
        this.action('copy');
      }
      // Ctrl+X
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'x' && !inInput && this.activeBlock) {
        e.preventDefault();
        this.action('cut');
      }
      // Ctrl+Shift+D
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'd' && this.activeBlock) {
        e.preventDefault();
        this.action('duplicate');
      }
      // Ctrl+Alt+T
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === 't' && this.activeBlock) {
        e.preventDefault();
        this.action('add-before');
      }
      // Ctrl+Alt+Y
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === 'y' && this.activeBlock) {
        e.preventDefault();
        this.action('add-after');
      }
      // Shift+Alt+Z
      if ((e.altKey && e.shiftKey && e.key.toLowerCase() === 'z') && this.activeBlock) {
        e.preventDefault();
        this.action('delete');
      }
      // Slash "/" command to add block
      if (e.key === '/' && !inInput && this.activeBlock) {
        e.preventDefault();
        this.openBlockPicker();
      }
    });
  },

  selectBlock(blockEl, imgEl = null) {
    document.querySelectorAll('.gutenberg-selected').forEach(el => {
      el.classList.remove('gutenberg-selected', 'ring-2', 'ring-[#2271b1]');
    });

    this.activeBlock = blockEl;
    this.activeImg = imgEl || blockEl.querySelector('img');
    this.activeBlockIndex = parseInt(blockEl.dataset.blockIndex ?? -1);

    blockEl.classList.add('gutenberg-selected', 'ring-2', 'ring-[#2271b1]');
    this.updateToolbarPosition();
  },

  updateToolbarPosition() {
    if (!this.activeBlock) return;
    const toolbar = document.getElementById('gutenberg-toolbar');
    if (!toolbar) return;

    const target = this.activeImg || this.activeBlock;
    const rect = target.getBoundingClientRect();

    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      toolbar.classList.add('hidden');
      return;
    }

    toolbar.classList.remove('hidden');
    const tbHeight = toolbar.offsetHeight || 38;
    const topPos = Math.max(10, rect.top - tbHeight - 8);
    const leftPos = Math.max(10, Math.min(window.innerWidth - toolbar.offsetWidth - 10, rect.left));

    toolbar.style.top = `${topPos}px`;
    toolbar.style.left = `${leftPos}px`;
  },

  hideToolbar() {
    const toolbar = document.getElementById('gutenberg-toolbar');
    if (toolbar) toolbar.classList.add('hidden');
    this.hidePopovers();
  },

  hidePopovers() {
    ['gutenberg-context-menu', 'gutenberg-filter-popover', 'gutenberg-crop-popover', 'gutenberg-link-popover', 'gutenberg-align-popover'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
  },

  toggleContextMenu(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('gutenberg-context-menu');
    const btn = document.getElementById('btn-gutenberg-more');
    if (!menu || !btn) return;

    if (!menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      return;
    }

    this.hidePopovers();
    const btnRect = btn.getBoundingClientRect();
    menu.classList.remove('hidden');
    menu.style.top = `${btnRect.bottom + 6}px`;
    menu.style.left = `${Math.min(window.innerWidth - 300, btnRect.left - 150)}px`;
  },

  action(act) {
    this.hidePopovers();
    if (!this.activeBlock) return;

    if (act === 'copy') {
      if (this.activeImg) {
        navigator.clipboard?.writeText(this.activeImg.src);
      }
      this.copiedBlock = this.activeBlock.cloneNode(true);
      CMS.showToast('Bloque copiado al portapapeles (Ctrl+C)', 'info');
    } else if (act === 'cut') {
      this.copiedBlock = this.activeBlock.cloneNode(true);
      this.activeBlock.remove();
      this.hideToolbar();
      this.syncActiveCanvas();
      CMS.showToast('Bloque cortado (Ctrl+X)', 'info');
    } else if (act === 'duplicate') {
      const clone = this.activeBlock.cloneNode(true);
      this.activeBlock.parentNode.insertBefore(clone, this.activeBlock.nextSibling);
      this.bindBlockEvents(clone);
      this.selectBlock(clone);
      this.syncActiveCanvas();
      CMS.showToast('Bloque duplicado (Ctrl+Shift+D)', 'success');
    } else if (act === 'add-before') {
      this.openBlockPicker(this.activeBlockIndex);
    } else if (act === 'add-after') {
      this.openBlockPicker(this.activeBlockIndex + 1);
    } else if (act === 'copy-styles') {
      if (this.activeImg) {
        this.copiedStyles = {
          filter: this.activeImg.style.filter || 'none',
          aspectRatio: this.activeImg.style.aspectRatio || 'auto',
          objectFit: this.activeImg.style.objectFit || 'cover',
          borderRadius: this.activeImg.style.borderRadius || ''
        };
        CMS.showToast('Estilos de imagen copiados', 'info');
      }
    } else if (act === 'paste-styles') {
      if (this.activeImg && this.copiedStyles) {
        this.activeImg.style.filter = this.copiedStyles.filter;
        this.activeImg.style.aspectRatio = this.copiedStyles.aspectRatio;
        this.activeImg.style.objectFit = this.copiedStyles.objectFit;
        if (this.copiedStyles.borderRadius) this.activeImg.style.borderRadius = this.copiedStyles.borderRadius;
        CMS.showToast('Estilos aplicados a la imagen', 'success');
        this.syncActiveCanvas();
      } else {
        CMS.showToast('No hay estilos copiados previamente', 'error');
      }
    } else if (act === 'lock') {
      this.isLocked = !this.isLocked;
      const lockLabel = document.getElementById('gutenberg-lock-text');
      if (lockLabel) lockLabel.textContent = this.isLocked ? 'Desbloquear' : 'Bloquear';
      CMS.showToast(this.isLocked ? 'Bloque bloqueado 🔒' : 'Bloque desbloqueado 🔓', 'info');
    } else if (act === 'rename') {
      const currentName = this.activeImg?.alt || this.activeBlock.dataset.blockName || 'Imagen';
      const newName = prompt('Introduce el nombre o descripción alt del bloque:', currentName);
      if (newName !== null) {
        if (this.activeImg) this.activeImg.alt = newName;
        this.activeBlock.dataset.blockName = newName;
        CMS.showToast('Bloque renombrado', 'success');
        this.syncActiveCanvas();
      }
    } else if (act === 'set-featured') {
      if (this.activeImg) {
        const url = this.activeImg.getAttribute('src');
        CMS.settings.og_image = url;
        const ogInput = document.getElementById('seo-og-image');
        if (ogInput) ogInput.value = url;
        CMS.showToast('¡Imagen establecida como imagen destacada de la web!', 'success');
      }
    } else if (act === 'edit-html') {
      const textarea = document.getElementById('gutenberg-html-textarea');
      if (textarea && this.activeBlock) {
        textarea.value = this.activeBlock.outerHTML;
        document.getElementById('gutenberg-html-modal').classList.remove('hidden');
      }
    } else if (act === 'delete') {
      if (confirm('¿Eliminar este bloque?')) {
        this.activeBlock.remove();
        this.hideToolbar();
        this.syncActiveCanvas();
        CMS.showToast('Bloque eliminado', 'info');
      }
    }
  },

  toggleAlignMenu(e) {
    if (e) e.stopPropagation();
    const pop = document.getElementById('gutenberg-align-popover');
    if (!pop) return;
    const isHidden = pop.classList.contains('hidden');
    this.hidePopovers();
    if (isHidden && this.activeBlock) {
      const rect = this.activeBlock.getBoundingClientRect();
      pop.classList.remove('hidden');
      pop.style.top = `${Math.max(10, rect.top - 140)}px`;
      pop.style.left = `${Math.max(10, rect.left)}px`;
    }
  },

  setAlignment(align) {
    this.hidePopovers();
    if (!this.activeBlock) return;
    if (align === 'left') {
      this.activeBlock.style.textAlign = 'left';
      if (this.activeImg) { this.activeImg.style.margin = '0 auto 0 0'; this.activeImg.style.display = 'block'; }
    } else if (align === 'center') {
      this.activeBlock.style.textAlign = 'center';
      if (this.activeImg) { this.activeImg.style.margin = '0 auto'; this.activeImg.style.display = 'block'; }
    } else if (align === 'right') {
      this.activeBlock.style.textAlign = 'right';
      if (this.activeImg) { this.activeImg.style.margin = '0 0 0 auto'; this.activeImg.style.display = 'block'; }
    } else if (align === 'full') {
      this.activeBlock.style.width = '100%';
      if (this.activeImg) { this.activeImg.style.width = '100%'; this.activeImg.style.maxWidth = '100%'; }
    }
    this.syncActiveCanvas();
    this.updateToolbarPosition();
  },

  toggleFilterMenu(e) {
    if (e) e.stopPropagation();
    const pop = document.getElementById('gutenberg-filter-popover');
    if (!pop) return;
    const isHidden = pop.classList.contains('hidden');
    this.hidePopovers();
    if (isHidden && this.activeBlock) {
      const rect = this.activeBlock.getBoundingClientRect();
      pop.classList.remove('hidden');
      pop.style.top = `${Math.max(10, rect.top - 160)}px`;
      pop.style.left = `${Math.max(10, rect.left)}px`;
    }
  },

  setFilter(fType) {
    this.hidePopovers();
    if (!this.activeImg) return;
    if (fType === 'none') this.activeImg.style.filter = 'none';
    if (fType === 'grayscale') this.activeImg.style.filter = 'grayscale(100%)';
    if (fType === 'warm') this.activeImg.style.filter = 'sepia(35%) saturate(140%)';
    if (fType === 'cool') this.activeImg.style.filter = 'hue-rotate(180deg)';
    if (fType === 'vintage') this.activeImg.style.filter = 'sepia(75%) contrast(110%)';
    if (fType === 'contrast') this.activeImg.style.filter = 'contrast(135%) brightness(105%)';
    CMS.showToast('Filtro aplicado', 'success');
    this.syncActiveCanvas();
  },

  toggleCropMenu(e) {
    if (e) e.stopPropagation();
    const pop = document.getElementById('gutenberg-crop-popover');
    if (!pop) return;
    const isHidden = pop.classList.contains('hidden');
    this.hidePopovers();
    if (isHidden && this.activeBlock) {
      const rect = this.activeBlock.getBoundingClientRect();
      pop.classList.remove('hidden');
      pop.style.top = `${Math.max(10, rect.top - 200)}px`;
      pop.style.left = `${Math.max(10, rect.left)}px`;
    }
  },

  setCrop(crop) {
    this.hidePopovers();
    if (!this.activeImg) return;
    if (crop === 'original') {
      this.activeImg.style.aspectRatio = 'auto';
      this.activeImg.style.borderRadius = '1rem';
    } else if (crop === 'square') {
      this.activeImg.style.aspectRatio = '1 / 1';
      this.activeImg.style.objectFit = 'cover';
      this.activeImg.style.borderRadius = '1rem';
    } else if (crop === 'standard') {
      this.activeImg.style.aspectRatio = '4 / 3';
      this.activeImg.style.objectFit = 'cover';
      this.activeImg.style.borderRadius = '1rem';
    } else if (crop === 'wide') {
      this.activeImg.style.aspectRatio = '16 / 9';
      this.activeImg.style.objectFit = 'cover';
      this.activeImg.style.borderRadius = '1rem';
    } else if (crop === 'circle') {
      this.activeImg.style.aspectRatio = '1 / 1';
      this.activeImg.style.objectFit = 'cover';
      this.activeImg.style.borderRadius = '9999px';
    }
    CMS.showToast('Proporción ajustada', 'success');
    this.syncActiveCanvas();
  },

  adjustZoom(delta) {
    if (!this.activeImg) return;
    const currentScale = parseFloat(this.activeImg.dataset.scale || '1');
    const newScale = Math.max(0.5, Math.min(2.5, currentScale + delta));
    this.activeImg.dataset.scale = newScale;
    this.activeImg.style.transform = `scale(${newScale})`;
    this.activeImg.style.transition = 'transform 0.2s ease';
    this.syncActiveCanvas();
  },

  toggleLinkMenu(e) {
    if (e) e.stopPropagation();
    const pop = document.getElementById('gutenberg-link-popover');
    if (!pop) return;
    const isHidden = pop.classList.contains('hidden');
    this.hidePopovers();
    if (isHidden && this.activeBlock) {
      const rect = this.activeBlock.getBoundingClientRect();
      const parentLink = this.activeImg?.closest('a');
      document.getElementById('gutenberg-link-url').value = parentLink ? parentLink.getAttribute('href') : '';
      document.getElementById('gutenberg-link-blank').checked = parentLink ? parentLink.target === '_blank' : false;
      pop.classList.remove('hidden');
      pop.style.top = `${Math.max(10, rect.top - 120)}px`;
      pop.style.left = `${Math.max(10, rect.left)}px`;
    }
  },

  applyLink() {
    const url = document.getElementById('gutenberg-link-url').value.trim();
    const blank = document.getElementById('gutenberg-link-blank').checked;
    this.hidePopovers();
    if (!this.activeImg) return;

    let parentLink = this.activeImg.closest('a');
    if (url) {
      if (!parentLink) {
        const a = document.createElement('a');
        this.activeImg.parentNode.insertBefore(a, this.activeImg);
        a.appendChild(this.activeImg);
        parentLink = a;
      }
      parentLink.href = url;
      if (blank) parentLink.target = '_blank';
      else parentLink.removeAttribute('target');
      CMS.showToast('Enlace aplicado', 'success');
    } else if (parentLink) {
      parentLink.parentNode.insertBefore(this.activeImg, parentLink);
      parentLink.remove();
      CMS.showToast('Enlace eliminado', 'info');
    }
    this.syncActiveCanvas();
  },

  removeLink() {
    document.getElementById('gutenberg-link-url').value = '';
    this.applyLink();
  },

  toggleCaption() {
    if (!this.activeBlock) return;
    let cap = this.activeBlock.querySelector('figcaption');
    if (!cap) {
      cap = document.createElement('figcaption');
      cap.className = 'mt-2 text-xs text-stone-500 font-medium text-center focus:outline-none focus:ring-1 focus:ring-amber-500 px-2 py-1 rounded';
      cap.contentEditable = 'true';
      cap.textContent = 'Escribe un pie de foto...';
      this.activeBlock.appendChild(cap);
    }
    cap.focus();
    this.syncActiveCanvas();
  },

  openReplaceModal(e) {
    if (e) e.stopPropagation();
    this.hidePopovers();
    document.getElementById('gutenberg-replace-modal').classList.remove('hidden');
  },

  closeReplaceModal() {
    document.getElementById('gutenberg-replace-modal').classList.add('hidden');
  },

  async handleReplaceUpload(files) {
    if (!files || files.length === 0) return;
    const fd = new FormData();
    fd.append('file', files[0]);

    try {
      const res = await fetch('/api/admin/media/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (res.ok && data.success && data.files?.length > 0) {
        const newUrl = '/' + data.files[0].url;
        if (this.activeImg) {
          this.activeImg.src = newUrl;
          CMS.showToast('Imagen reemplazada con éxito', 'success');
          this.syncActiveCanvas();
        }
        this.closeReplaceModal();
      } else {
        alert(data.error || 'Error al subir foto');
      }
    } catch (err) {
      alert('Error de conexión');
    }
  },

  openMediaLibraryForReplace() {
    this.closeReplaceModal();
    CMS.openMediaPicker('__gutenberg_replace__');
  },

  applyReplaceUrl() {
    const url = document.getElementById('gutenberg-replace-url-input').value.trim();
    if (url && this.activeImg) {
      this.activeImg.src = url;
      CMS.showToast('Imagen reemplazada', 'success');
      this.syncActiveCanvas();
      this.closeReplaceModal();
    }
  },

  openBlockPicker(targetIndex = null) {
    this.activeInsertIndex = targetIndex !== null ? targetIndex : this.activeBlockIndex + 1;
    document.getElementById('gutenberg-block-picker').classList.remove('hidden');
  },

  closeBlockPicker() {
    document.getElementById('gutenberg-block-picker').classList.add('hidden');
  },

  insertBlock(blockType) {
    this.closeBlockPicker();
    const container = document.getElementById('gutenberg-blocks-area') || document.getElementById('sections-gutenberg-canvas');
    if (!container) return;

    let newEl = document.createElement('div');
    newEl.className = 'gutenberg-block relative bg-white p-4 rounded-2xl border border-stone-200/90 shadow-xs hover:border-amber-500 transition group';
    
    if (blockType === 'image') {
      newEl.innerHTML = `
        <figure class="text-center">
          <div class="bg-stone-50 rounded-2xl p-2 inline-flex items-center justify-center border border-stone-200/60">
            <img src="../img/padres/padre_01.png" alt="Torres Murcia" class="gutenberg-img max-h-72 max-w-full w-auto mx-auto rounded-xl object-contain shadow-xs cursor-pointer transition">
          </div>
          <figcaption class="mt-2 text-xs text-stone-500 font-medium text-center focus:outline-none" contenteditable="true">Pie de foto editable...</figcaption>
        </figure>
      `;
    } else if (blockType === 'gallery') {
      newEl.innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div class="h-32 bg-stone-50 rounded-xl flex items-center justify-center p-1.5 border border-stone-200/60">
            <img src="../img/padres/padre_01.png" class="gutenberg-img max-h-full max-w-full object-contain cursor-pointer">
          </div>
          <div class="h-32 bg-stone-50 rounded-xl flex items-center justify-center p-1.5 border border-stone-200/60">
            <img src="../img/padres/padre_02.png" class="gutenberg-img max-h-full max-w-full object-contain cursor-pointer">
          </div>
          <div class="h-32 bg-stone-50 rounded-xl flex items-center justify-center p-1.5 border border-stone-200/60">
            <img src="../img/padres/padre_03.png" class="gutenberg-img max-h-full max-w-full object-contain cursor-pointer">
          </div>
        </div>
      `;
    } else if (blockType === 'paragraph') {
      newEl.innerHTML = `
        <p class="text-sm text-stone-700 leading-relaxed focus:outline-none p-2 rounded-xl" contenteditable="true">
          Escribe aquí el texto que desees. Puedes añadir información sobre la crianza, cuidados de los cachorros o detalles de Torres Murcia.
        </p>
      `;
    } else if (blockType === 'heading') {
      newEl.innerHTML = `
        <h2 class="text-xl sm:text-2xl font-black text-stone-900 focus:outline-none p-2 rounded-xl" contenteditable="true">
          Nuevo Título de Sección
        </h2>
      `;
    } else if (blockType === 'button') {
      newEl.innerHTML = `
        <div class="text-center py-2">
          <a href="https://wa.me/34613633421" target="_blank" class="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-700 text-white font-extrabold text-sm shadow hover:bg-amber-800 transition">
            <span>💬</span> <span contenteditable="true">Contactar por WhatsApp: 613 633 421</span>
          </a>
        </div>
      `;
    } else if (blockType === 'testimonial') {
      newEl.innerHTML = `
        <div class="bg-amber-50/70 p-5 rounded-2xl border border-amber-200/80 flex items-center gap-4">
          <img src="../img/padres/padre_02.png" class="gutenberg-img w-16 h-16 rounded-full object-cover shadow border border-white">
          <div>
            <p class="text-xs italic text-stone-800 leading-relaxed" contenteditable="true">"Una experiencia inmejorable. Nuestro cachorro llegó sano, cariñoso y muy sociable. Gracias a Torres Murcia por todo."</p>
            <span class="block text-[11px] font-bold text-amber-900 mt-1" contenteditable="true">— Familia Martínez (Madrid)</span>
          </div>
        </div>
      `;
    }

    const promptRow = document.createElement('div');
    promptRow.className = 'gutenberg-prompt-row my-3 py-2 px-3 border border-dashed border-stone-200 rounded-xl hover:border-amber-500 transition cursor-pointer flex items-center gap-3 text-stone-400 hover:text-stone-700 bg-white/40 select-none';
    promptRow.onclick = () => this.openBlockPicker();
    promptRow.innerHTML = `
      <div class="w-5 h-5 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs font-bold shadow-xs hover:bg-amber-600">+</div>
      <span class="font-serif italic text-xs text-stone-400">Teclea <span class="font-mono text-stone-600 font-bold">/</span> para elegir un bloque</span>
    `;

    container.appendChild(newEl);
    container.appendChild(promptRow);

    this.bindBlockEvents(newEl);
    this.selectBlock(newEl);
    this.syncActiveCanvas();
    CMS.showToast('Bloque añadido con éxito', 'success');
  },

  closeHtmlModal() {
    document.getElementById('gutenberg-html-modal').classList.add('hidden');
  },

  saveHtmlBlock() {
    const textarea = document.getElementById('gutenberg-html-textarea');
    if (!textarea || !this.activeBlock) return;
    const temp = document.createElement('div');
    temp.innerHTML = textarea.value.trim();
    if (temp.firstElementChild) {
      const newEl = temp.firstElementChild;
      this.activeBlock.parentNode.replaceChild(newEl, this.activeBlock);
      this.bindBlockEvents(newEl);
      this.selectBlock(newEl);
      this.closeHtmlModal();
      this.syncActiveCanvas();
      CMS.showToast('HTML actualizado con éxito', 'success');
    }
  },

  moveSelectedBlock(direction) {
    if (!this.activeBlock) return;
    const parent = this.activeBlock.parentNode;
    if (direction === -1 && this.activeBlock.previousElementSibling) {
      parent.insertBefore(this.activeBlock, this.activeBlock.previousElementSibling);
    } else if (direction === 1 && this.activeBlock.nextElementSibling) {
      parent.insertBefore(this.activeBlock.nextElementSibling, this.activeBlock);
    }
    this.syncActiveCanvas();
    this.updateToolbarPosition();
  },

  bindBlockEvents(blockEl) {
    blockEl.addEventListener('click', (e) => {
      e.stopPropagation();
      const img = e.target.closest('img') || blockEl.querySelector('img');
      this.selectBlock(blockEl, img);
    });

    const imgs = blockEl.querySelectorAll('img');
    imgs.forEach(img => {
      img.classList.add('gutenberg-img');
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectBlock(blockEl, img);
      });
    });
  },

  syncActiveCanvas() {
    CMS.markUnpublished();
  },

  createNewPage() {
    const title = prompt('Introduce el título de la nueva página:');
    if (!title) return;
    const slug = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
    const newPage = {
      slug: slug,
      title: title,
      meta_title: `${title} – Torres Murcia`,
      meta_description: `Información sobre ${title} en Criadero Torres Murcia.`,
      blocks: [
        { type: 'heading', text: title },
        { type: 'paragraph', text: 'Escribe aquí la información sobre esta página...' }
      ]
    };

    fetch('/api/admin/pages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPage)
    }).then(res => res.json()).then(data => {
      if (data.success) {
        CMS.showToast(`Página '${title}' creada`, 'success');
        CMS.loadPages().then(() => CMS.selectPage(slug));
      } else {
        alert(data.error || 'Error al crear página');
      }
    });
  },

  async saveCurrentPage() {
    const slug = document.getElementById('current-page-slug')?.value.trim();
    const title = document.getElementById('current-page-title')?.value.trim();
    if (!slug || !title) {
      alert('Por favor indica título y slug para la página');
      return;
    }

    const container = document.getElementById('gutenberg-blocks-area');
    if (!container) return;

    const blockEls = container.querySelectorAll('.gutenberg-block');
    const blocks = [];

    blockEls.forEach(el => {
      const bType = el.dataset.blockType || 'paragraph';
      const h = el.querySelector('h1, h2, h3');
      const p = el.querySelector('p');
      const img = el.querySelector('img');
      const cap = el.querySelector('figcaption');
      const btn = el.querySelector('a');

      if (h) {
        blocks.push({ type: 'heading', text: h.textContent.trim() });
      } else if (img) {
        blocks.push({
          type: 'image',
          url: img.getAttribute('src'),
          alt: img.alt || 'Torres Murcia',
          caption: cap ? cap.textContent.trim() : '',
          filter: img.style.filter || 'none',
          aspectRatio: img.style.aspectRatio || 'auto'
        });
      } else if (p && !el.querySelector('.bg-amber-50')) {
        blocks.push({ type: 'paragraph', text: p.textContent.trim() });
      } else if (btn) {
        blocks.push({ type: 'button', text: btn.textContent.trim(), url: btn.getAttribute('href') });
      }
    });

    try {
      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, title, blocks, is_published: 1 })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        CMS.showToast(data.message, 'success');
        CMS.markUnpublished();
        await CMS.loadPages();
        CMS.renderPages();
      } else {
        alert(data.error || 'Error al guardar página');
      }
    } catch (e) {
      alert('Error de conexión al guardar página');
    }
  },

  async deleteCurrentPage() {
    const slug = document.getElementById('current-page-slug')?.value.trim();
    if (!slug) return;
    if (!confirm(`¿Eliminar permanentemente la página "${slug}"?`)) return;

    try {
      const res = await fetch(`/api/admin/pages/${slug}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        CMS.showToast('Página eliminada', 'info');
        CMS.markUnpublished();
        await CMS.loadPages();
        CMS.currentPageSlug = CMS.pages[0]?.slug || '';
        CMS.renderPages();
      } else {
        alert(data.error || 'Error al eliminar');
      }
    } catch (e) {
      alert('Error de conexión');
    }
  }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  CMS.init();
});
