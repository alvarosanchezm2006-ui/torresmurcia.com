// Lógica de interactividad y Panel de Edición para Torres Murcia

// Validar y limpiar localStorage si estuviera corrupto
let breeds = [];
try {
  const localData = localStorage.getItem("torres_murcia_breeds");
  // Always use fresh data from data.js (bypass old cache)
  if (false && localData) {
    const parsed = JSON.parse(localData);
    // Verificar que las razas tengan los padres correctamente
    if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].parents && parsed[0].parents.father && parsed[0].parents.father.name) {
      breeds = parsed;
    } else {
      localStorage.removeItem("torres_murcia_breeds");
      breeds = JSON.parse(JSON.stringify(BREEDS_DATA));
    }
  } else {
    breeds = JSON.parse(JSON.stringify(BREEDS_DATA));
  }
} catch (e) {
  console.warn("Restableciendo datos predeterminados:", e);
  localStorage.removeItem("torres_murcia_breeds");
  breeds = JSON.parse(JSON.stringify(BREEDS_DATA));
}

let currentFilter = "all";
let searchQuery = "";
let selectedBreed = null;
let activeModalTab = "parents";

// Imagen de reserva ultra rápida si el servidor tarda
const FALLBACK_IMG = "/img/padres/padre_01.png";

document.addEventListener("DOMContentLoaded", () => {
  renderBreeds();
  setupEventListeners();
  checkUrlHash();
  setupEditor();
});

function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderBreeds();
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active", "bg-amber-600", "text-white"));
      filterButtons.forEach((b) => b.classList.add("bg-stone-100", "text-stone-700", "hover:bg-stone-200"));
      
      btn.classList.add("active", "bg-amber-600", "text-white");
      btn.classList.remove("bg-stone-100", "text-stone-700", "hover:bg-stone-200");
      
      currentFilter = btn.dataset.category || "all";
      renderBreeds();
    });
  });

  const modal = document.getElementById("breed-modal");
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  const editorModal = document.getElementById("editor-modal");
  editorModal?.addEventListener("click", (e) => {
    if (e.target === editorModal) closeEditorModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeEditorModal();
    }
  });

  window.addEventListener("hashchange", checkUrlHash);
}

function checkUrlHash() {
  const hash = window.location.hash;
  if (hash.startsWith("#raza-")) {
    const breedId = hash.replace("#raza-", "");
    openBreedModal(breedId);
  }
}

// Normaliza texto: quita tildes y pasa a minúsculas para búsqueda flexible
function normalizeText(str) {
  if (!str) return "";
  return str.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // quita tildes
    .replace(/[^a-z0-9\s]/g, " ")                     // quita puntuación
    .trim();
}

// Búsqueda fuzzy: permite errores tipográficos pequeños
function fuzzyMatch(text, query) {
  if (!text || !query) return false;
  const t = normalizeText(text);
  const q = normalizeText(query);
  if (t.includes(q)) return true;
  // Partial word match - each word in the query must appear somewhere
  const words = q.split(/\s+/).filter(w => w.length >= 2);
  return words.every(word => t.includes(word));
}

function getFilteredBreeds() {
  return breeds.filter((breed) => {
    const matchesFilter = currentFilter === "all" || breed.category === currentFilter;
    if (!matchesFilter) return false;
    if (searchQuery === "") return true;

    const fatherName = breed.parents?.father?.name || "";
    const motherName = breed.parents?.mother?.name || "";
    const highlights = Array.isArray(breed.highlights) ? breed.highlights.join(" ") : "";
    const description = breed.description || "";
    const origin = breed.origin || "";

    return (
      fuzzyMatch(breed.name, searchQuery) ||
      fuzzyMatch(breed.tagline, searchQuery) ||
      fuzzyMatch(breed.coat, searchQuery) ||
      fuzzyMatch(breed.size, searchQuery) ||
      fuzzyMatch(highlights, searchQuery) ||
      fuzzyMatch(fatherName, searchQuery) ||
      fuzzyMatch(motherName, searchQuery) ||
      fuzzyMatch(description, searchQuery) ||
      fuzzyMatch(origin, searchQuery)
    );
  });
}

function renderBreeds() {
  const container = document.getElementById("breeds-grid");
  const countEl = document.getElementById("breeds-count");
  const emptyState = document.getElementById("empty-state");

  if (!container) return;

  const filtered = getFilteredBreeds();

  if (countEl) {
    countEl.textContent = `${filtered.length} razas disponibles`;
  }

  if (filtered.length === 0) {
    container.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  container.innerHTML = filtered
    .map((breed) => {
      const categoryBadge =
        breed.category === "toy"
          ? `<span class="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">🐾 Toy / Miniatura</span>`
          : breed.category === "medium"
          ? `<span class="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">🌿 Mediano & Familiar</span>`
          : `<span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">🛡️ Grande & Guardián</span>`;

      const fatherName = breed.parents?.father?.name || "Semental Torres Murcia";
      const motherName = breed.parents?.mother?.name || "Reproductora Torres Murcia";
      const highlights = Array.isArray(breed.highlights) ? breed.highlights : [];

      return `
        <article class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200 flex flex-col group relative">
          
          <!-- Botón Rápido de Edición -->
          <button 
            onclick="openEditBreedModal('${breed.id}')"
            class="absolute top-3 right-3 z-10 bg-white/90 hover:bg-amber-600 hover:text-white text-stone-700 p-2 rounded-xl shadow-md border border-stone-200 transition-all opacity-80 group-hover:opacity-100"
            title="Editar esta raza y sus padres"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </button>

          <div class="relative overflow-hidden aspect-[4/3] bg-gradient-to-b from-stone-50 to-stone-100 flex items-center justify-center p-2">
            <img 
              src="${breed.image}" 
              alt="${breed.name}" 
              class="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-500" 
              loading="lazy"
              onerror="this.onerror=null; this.src='${FALLBACK_IMG}';"
            />
            <div class="absolute top-3 left-3 flex flex-wrap gap-2">
              ${categoryBadge}
            </div>
            <div class="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg">
              ${breed.size}
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-2xl font-bold text-stone-900 mb-1 group-hover:text-amber-700 transition-colors">
                ${breed.name}
              </h3>
              <p class="text-stone-600 text-sm italic mb-4 line-clamp-2">
                "${breed.tagline}"
              </p>

              <!-- Vista previa de los Padres -->
              <div class="bg-amber-50/70 border border-amber-200/60 rounded-xl p-3 mb-4">
                <div class="flex items-center justify-between text-xs font-semibold text-amber-900 mb-1.5">
                  <span class="flex items-center gap-1">👑 Padres Reproductores</span>
                  <span class="text-amber-700 font-normal">Pedigrí LOE</span>
                </div>
                <div class="text-xs text-stone-700 space-y-1">
                  <div class="flex items-center gap-1.5 truncate">
                    <span class="text-blue-600 font-bold">♂</span>
                    <span class="truncate font-medium">${fatherName}</span>
                  </div>
                  <div class="flex items-center gap-1.5 truncate">
                    <span class="text-pink-600 font-bold">♀</span>
                    <span class="truncate font-medium">${motherName}</span>
                  </div>
                </div>
              </div>

              <!-- Highlights -->
              <div class="flex flex-wrap gap-1.5 mb-5">
                ${highlights
                  .map(
                    (h) =>
                      `<span class="bg-stone-100 text-stone-700 text-xs px-2 py-0.5 rounded-md font-medium">✓ ${h}</span>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
              <button 
                onclick="openBreedModal('${breed.id}')" 
                class="flex-1 bg-stone-900 hover:bg-amber-700 text-white font-medium py-2.5 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Ver Raza y Padres</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </button>
              
              <a 
                href="${getWhatsAppLink(breed, 'general')}" 
                target="_blank" 
                rel="noopener"
                class="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl transition-colors flex items-center justify-center"
                title="Consultar por WhatsApp"
              >
                <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openBreedModal(breedId) {
  const breed = breeds.find((b) => b.id === breedId);
  if (!breed) return;

  selectedBreed = breed;
  window.location.hash = `raza-${breed.id}`;

  const modal = document.getElementById("breed-modal");
  activeModalTab = "parents";
  renderModalBody();

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeModal() {
  const modal = document.getElementById("breed-modal");
  modal?.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
  if (window.location.hash.startsWith("#raza-")) {
    history.pushState("", document.title, window.location.pathname + window.location.search);
  }
}

function setModalTab(tab) {
  activeModalTab = tab;
  renderModalBody();
}

function renderModalBody() {
  if (!selectedBreed) return;
  const breed = selectedBreed;
  const container = document.getElementById("modal-dynamic-content");

  const father = breed.parents?.father || { name: "Semental Seleccionado", title: "Línea Top", pedigree: "LOE", weight: "-", photo: FALLBACK_IMG, tests: ["Salud garantizada"], temperament: "Equilibrado" };
  const mother = breed.parents?.mother || { name: "Hembra Seleccionada", title: "Línea Top", pedigree: "LOE", weight: "-", photo: FALLBACK_IMG, tests: ["Salud garantizada"], temperament: "Dulce" };
  const puppies = Array.isArray(breed.puppies) ? breed.puppies : [];
  const highlights = Array.isArray(breed.highlights) ? breed.highlights : [];

  const tabsHtml = `
    <div class="border-b border-stone-200 px-6 pt-4 flex gap-2 sm:gap-4 overflow-x-auto bg-stone-50">
      <button 
        onclick="setModalTab('parents')" 
        class="pb-3 px-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
          activeModalTab === "parents"
            ? "border-amber-600 text-amber-700 bg-white rounded-t-lg"
            : "border-transparent text-stone-600 hover:text-stone-900"
        }"
      >
        <span>👑 Padres Reproductores</span>
        <span class="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-bold">Padre y Madre</span>
      </button>

      <button 
        onclick="setModalTab('info')" 
        class="pb-3 px-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
          activeModalTab === "info"
            ? "border-amber-600 text-amber-700 bg-white rounded-t-lg"
            : "border-transparent text-stone-600 hover:text-stone-900"
        }"
      >
        <span>📖 Ficha de la Raza</span>
      </button>

      <button 
        onclick="setModalTab('puppies')" 
        class="pb-3 px-3 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
          activeModalTab === "puppies"
            ? "border-amber-600 text-amber-700 bg-white rounded-t-lg"
            : "border-transparent text-stone-600 hover:text-stone-900"
        }"
      >
        <span>🐾 Camadas & Cachorros</span>
        <span class="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-bold">${puppies.length}</span>
      </button>

      <button 
        onclick="closeModal(); openEditBreedModal('${breed.id}')" 
        class="ml-auto pb-3 px-3 text-xs font-semibold text-amber-700 hover:text-amber-900 flex items-center gap-1.5"
      >
        <span>✏️ Editar Datos</span>
      </button>
    </div>
  `;

  let tabContent = "";

  if (activeModalTab === "parents") {
    tabContent = `
      <div class="p-6 space-y-6">
        <div class="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-sm text-stone-800 flex items-start gap-3">
          <div class="text-2xl">🧬</div>
          <div>
            <h4 class="font-bold text-amber-900 text-base">Garantía Genética y Linaje de Torres Murcia</h4>
            <p class="text-stone-600 mt-0.5 leading-relaxed">
              En Torres Murcia seleccionamos minuciosamente a los progenitores de cada raza. Nuestros ejemplares reproductores están inscritos en el Libro de Orígenes Español (LOE/RSCE), testados frente a patologías hereditarias y criados en un entorno familiar y cariñoso.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- PADRE -->
          <div class="bg-white border-2 border-blue-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div class="bg-blue-600 text-white px-4 py-2 flex items-center justify-between">
              <span class="font-bold flex items-center gap-1.5">
                <span>♂</span> EL PADRE (Semental)
              </span>
              <span class="text-xs bg-blue-500 px-2 py-0.5 rounded text-white font-medium">${(father.pedigree || 'LOE').split('•')[0]}</span>
            </div>
            
            <div class="aspect-[16/10] bg-stone-50 relative flex items-center justify-center p-2">
              <img src="${father.photo || FALLBACK_IMG}" alt="${father.name}" class="max-w-full max-h-full object-contain" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';">
              <div class="absolute bottom-2 left-2 bg-stone-900/80 text-white text-xs px-2.5 py-1 rounded">
                Peso: ${father.weight || 'Estándar'}
              </div>
            </div>

            <div class="p-5 space-y-3">
              <div>
                <h4 class="text-xl font-bold text-stone-900">${father.name}</h4>
                <p class="text-blue-700 text-sm font-semibold">${father.title || 'Línea de Morfología'}</p>
              </div>

              <div class="text-xs space-y-1.5 text-stone-600 border-t border-stone-100 pt-3">
                <p><strong class="text-stone-800">Color:</strong> ${father.color || 'Típico de la raza'}</p>
                <p><strong class="text-stone-800">Pedigrí:</strong> ${father.pedigree || 'Inscrito RSCE'}</p>
                <p><strong class="text-stone-800">Temperamento:</strong> ${father.temperament || 'Noble y cariñoso'}</p>
              </div>

              <div class="border-t border-stone-100 pt-3">
                <h5 class="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2">Test de Salud Oficiales:</h5>
                <ul class="space-y-1">
                  ${(father.tests || ['Test genético completo', 'Revisión veterinaria']).map(t => `<li class="text-xs text-emerald-700 flex items-center gap-1.5"><span class="font-bold">✓</span> ${t}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>

          <!-- MADRE -->
          <div class="bg-white border-2 border-pink-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div class="bg-pink-600 text-white px-4 py-2 flex items-center justify-between">
              <span class="font-bold flex items-center gap-1.5">
                <span>♀</span> LA MADRE (Reproductora)
              </span>
              <span class="text-xs bg-pink-500 px-2 py-0.5 rounded text-white font-medium">${(mother.pedigree || 'LOE').split('•')[0]}</span>
            </div>
            
            <div class="aspect-[16/10] bg-stone-50 relative flex items-center justify-center p-2">
              <img src="${mother.photo || FALLBACK_IMG}" alt="${mother.name}" class="max-w-full max-h-full object-contain" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';">
              <div class="absolute bottom-2 left-2 bg-stone-900/80 text-white text-xs px-2.5 py-1 rounded">
                Peso: ${mother.weight || 'Estándar'}
              </div>
            </div>

            <div class="p-5 space-y-3">
              <div>
                <h4 class="text-xl font-bold text-stone-900">${mother.name}</h4>
                <p class="text-pink-700 text-sm font-semibold">${mother.title || 'Línea de Belleza'}</p>
              </div>

              <div class="text-xs space-y-1.5 text-stone-600 border-t border-stone-100 pt-3">
                <p><strong class="text-stone-800">Color:</strong> ${mother.color || 'Típico de la raza'}</p>
                <p><strong class="text-stone-800">Pedigrí:</strong> ${mother.pedigree || 'Inscrita RSCE'}</p>
                <p><strong class="text-stone-800">Temperamento:</strong> ${mother.temperament || 'Muy dulce y maternal'}</p>
              </div>

              <div class="border-t border-stone-100 pt-3">
                <h5 class="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2">Test de Salud Oficiales:</h5>
                <ul class="space-y-1">
                  ${(mother.tests || ['Test genético completo', 'Revisión veterinaria']).map(t => `<li class="text-xs text-emerald-700 flex items-center gap-1.5"><span class="font-bold">✓</span> ${t}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center pt-2">
          <a 
            href="${getWhatsAppLink(breed, 'parents')}" 
            target="_blank" 
            class="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all text-sm"
          >
            <span>Preguntar sobre camadas de estos padres por WhatsApp</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </a>
        </div>
      </div>
    `;
  } else if (activeModalTab === "info") {
    tabContent = `
      <div class="p-6 space-y-6">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="bg-stone-50 p-3 rounded-xl border border-stone-200">
            <span class="text-xs text-stone-500 block">Tamaño</span>
            <span class="font-bold text-stone-900 text-sm">${breed.size}</span>
          </div>
          <div class="bg-stone-50 p-3 rounded-xl border border-stone-200">
            <span class="text-xs text-stone-500 block">Esperanza de Vida</span>
            <span class="font-bold text-stone-900 text-sm">${breed.lifespan}</span>
          </div>
          <div class="bg-stone-50 p-3 rounded-xl border border-stone-200">
            <span class="text-xs text-stone-500 block">Nivel de Energía</span>
            <span class="font-bold text-stone-900 text-sm">${breed.energy}</span>
          </div>
          <div class="bg-stone-50 p-3 rounded-xl border border-stone-200">
            <span class="text-xs text-stone-500 block">Origen</span>
            <span class="font-bold text-stone-900 text-sm">${breed.origin}</span>
          </div>
        </div>

        <div>
          <h4 class="font-bold text-stone-900 text-lg mb-2">Sobre el ${breed.name}</h4>
          <p class="text-stone-700 leading-relaxed">${breed.description}</p>
        </div>

        <div>
          <h4 class="font-bold text-stone-900 text-base mb-2">Tipo de Pelaje y Cuidados</h4>
          <p class="text-stone-600 text-sm bg-stone-50 p-3.5 rounded-xl border border-stone-200">${breed.coat}</p>
        </div>

        <div>
          <h4 class="font-bold text-stone-900 text-base mb-2">Lo más destacado</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${highlights.map(h => `
              <div class="flex items-center gap-2 text-sm text-stone-800 bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                <span class="text-amber-600 font-bold text-lg">★</span>
                <span>${h}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (activeModalTab === "puppies") {
    tabContent = `
      <div class="p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-stone-900 text-lg">Camadas & Cachorros Actuales</h4>
          <span class="text-xs text-stone-500">Actualizado recientemente</span>
        </div>

        <div class="space-y-3">
          ${puppies.map(p => `
            <div class="border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-50/50 hover:bg-stone-50 transition-colors">
              <div>
                <div class="flex items-center gap-2">
                  <h5 class="font-bold text-stone-900">${p.name}</h5>
                  <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    p.status === 'Disponible' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : p.status === 'Reservado' 
                      ? 'bg-stone-200 text-stone-700' 
                      : 'bg-amber-100 text-amber-800'
                  }">${p.status}</span>
                </div>
                <p class="text-xs text-stone-600 mt-1">
                  <strong>Sexo:</strong> ${p.gender} • <strong>Edad:</strong> ${p.age} • <strong>Entrega:</strong> ${p.readyDate}
                </p>
              </div>

              <a 
                href="${getWhatsAppLink(breed, 'puppy', p.name)}" 
                target="_blank" 
                class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-4 rounded-lg self-start sm:self-auto transition-colors flex items-center gap-1.5"
              >
                <span>Solicitar Fotos y Reserva</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </a>
            </div>
          `).join('')}
        </div>

        <div class="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-900 space-y-1">
          <p class="font-bold">Todos nuestros cachorros se entregan con:</p>
          <p>✓ Cartilla Oficial de Vacunación y Desparasitación al día</p>
          <p>✓ Microchip homologado implantado por veterinario colegiado</p>
          <p>✓ Garantía vírica de 15 días y congénita/genética por escrito</p>
          <p>✓ Inscripción en el Libro de Orígenes Español (LOE/RSCE opcional)</p>
          <p>✓ Envío seguro con servicio de transporte especializado de mascotas a toda España</p>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <!-- Header Modal -->
    <div class="p-6 bg-stone-900 text-white flex items-start justify-between">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="text-amber-400 text-xs font-bold uppercase tracking-wider">Criadero Torres Murcia</span>
          <span class="text-stone-500">•</span>
          <span class="text-stone-300 text-xs">${breed.size}</span>
        </div>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-white">${breed.name}</h3>
        <p class="text-stone-300 text-sm mt-1">${breed.tagline}</p>
      </div>
      <button onclick="closeModal()" class="text-stone-400 hover:text-white p-2 rounded-lg bg-stone-800/80 hover:bg-stone-800 transition-colors">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    ${tabsHtml}
    ${tabContent}
  `;
}

function getWhatsAppLink(breed, context = "general", extra = "") {
  const phone = "34613633421";
  let message = "";

  const fatherName = breed.parents?.father?.name || "el padre";
  const motherName = breed.parents?.mother?.name || "la madre";

  if (context === "parents") {
    message = `¡Hola Torres Murcia! He visto en vuestra web la raza ${breed.name} y los padres reproductores (${fatherName} y ${motherName}). Me gustaría recibir más fotos e información sobre sus camadas disponibles.`;
  } else if (context === "puppy") {
    message = `¡Hola Torres Murcia! Me interesa la "${extra}" de ${breed.name}. ¿Podríais enviarme fotos, vídeos y detalles de disponibilidad?`;
  } else {
    message = `¡Hola Torres Murcia! Quisiera más información sobre la raza ${breed.name} y conocer a los padres y cachorros disponibles.`;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// ==========================================
// PANEL DE EDICIÓN VISUAL INTEGRADO
// ==========================================

function setupEditor() {
  // Inicialización segura
}

let editingBreedId = null;

function openEditBreedModal(breedId) {
  editingBreedId = breedId;
  const breed = breeds.find((b) => b.id === breedId);
  if (!breed) return;

  const modal = document.getElementById("editor-modal");
  const formContent = document.getElementById("editor-form-content");

  const father = breed.parents?.father || {};
  const mother = breed.parents?.mother || {};

  formContent.innerHTML = `
    <div class="space-y-6">
      <div class="bg-amber-50 p-4 rounded-xl border border-amber-200 text-xs text-amber-900">
        Estás editando la raza <strong>${breed.name}</strong>. Todos los cambios se guardan automáticamente en tu navegador y podrás descargar el archivo final listo para la web de tu amigo.
      </div>

      <!-- General Info -->
      <div class="space-y-3">
        <h4 class="font-bold text-stone-900 text-sm border-b pb-1">Datos Principales</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Nombre de la Raza</label>
            <input type="text" id="edit-breed-name" value="${breed.name || ''}" class="w-full text-xs p-2.5 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Frase / Subtítulo</label>
            <input type="text" id="edit-breed-tagline" value="${breed.tagline || ''}" class="w-full text-xs p-2.5 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Tamaño / Peso</label>
            <input type="text" id="edit-breed-size" value="${breed.size || ''}" class="w-full text-xs p-2.5 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">URL Foto Principal</label>
            <input type="text" id="edit-breed-image" value="${breed.image || ''}" class="w-full text-xs p-2.5 border rounded-lg">
          </div>
        </div>
      </div>

      <!-- El Padre -->
      <div class="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-3">
        <h4 class="font-bold text-blue-900 text-sm flex items-center gap-1.5">
          <span>♂</span> El Padre (Semental)
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Nombre del Padre</label>
            <input type="text" id="edit-father-name" value="${father.name || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Título / Linaje</label>
            <input type="text" id="edit-father-title" value="${father.title || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Pedigrí LOE</label>
            <input type="text" id="edit-father-pedigree" value="${father.pedigree || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">URL Foto del Padre</label>
            <input type="text" id="edit-father-photo" value="${father.photo || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Peso</label>
            <input type="text" id="edit-father-weight" value="${father.weight || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Temperamento</label>
            <input type="text" id="edit-father-temperament" value="${father.temperament || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
        </div>
      </div>

      <!-- La Madre -->
      <div class="bg-pink-50/60 p-4 rounded-xl border border-pink-200 space-y-3">
        <h4 class="font-bold text-pink-900 text-sm flex items-center gap-1.5">
          <span>♀</span> La Madre (Reproductora)
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Nombre de la Madre</label>
            <input type="text" id="edit-mother-name" value="${mother.name || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Título / Linaje</label>
            <input type="text" id="edit-mother-title" value="${mother.title || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Pedigrí LOE</label>
            <input type="text" id="edit-mother-pedigree" value="${mother.pedigree || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">URL Foto de la Madre</label>
            <input type="text" id="edit-mother-photo" value="${mother.photo || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Peso</label>
            <input type="text" id="edit-mother-weight" value="${mother.weight || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-stone-700 mb-1">Temperamento</label>
            <input type="text" id="edit-mother-temperament" value="${mother.temperament || ''}" class="w-full text-xs p-2 border rounded-lg">
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function saveBreedChanges() {
  if (!editingBreedId) return;
  const breed = breeds.find((b) => b.id === editingBreedId);
  if (!breed) return;

  breed.name = document.getElementById("edit-breed-name").value;
  breed.tagline = document.getElementById("edit-breed-tagline").value;
  breed.size = document.getElementById("edit-breed-size").value;
  breed.image = document.getElementById("edit-breed-image").value;

  if (!breed.parents) breed.parents = { father: {}, mother: {} };
  if (!breed.parents.father) breed.parents.father = {};
  if (!breed.parents.mother) breed.parents.mother = {};

  breed.parents.father.name = document.getElementById("edit-father-name").value;
  breed.parents.father.title = document.getElementById("edit-father-title").value;
  breed.parents.father.pedigree = document.getElementById("edit-father-pedigree").value;
  breed.parents.father.photo = document.getElementById("edit-father-photo").value;
  breed.parents.father.weight = document.getElementById("edit-father-weight").value;
  breed.parents.father.temperament = document.getElementById("edit-father-temperament").value;

  breed.parents.mother.name = document.getElementById("edit-mother-name").value;
  breed.parents.mother.title = document.getElementById("edit-mother-title").value;
  breed.parents.mother.pedigree = document.getElementById("edit-mother-pedigree").value;
  breed.parents.mother.photo = document.getElementById("edit-mother-photo").value;
  breed.parents.mother.weight = document.getElementById("edit-mother-weight").value;
  breed.parents.mother.temperament = document.getElementById("edit-mother-temperament").value;

  localStorage.setItem("torres_murcia_breeds", JSON.stringify(breeds));

  renderBreeds();
  closeEditorModal();
  showToast("¡Cambios guardados con éxito en tu navegador!");
}

function closeEditorModal() {
  const modal = document.getElementById("editor-modal");
  modal?.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function resetToDefaults() {
  if (confirm("¿Seguro que deseas restablecer todos los datos a la versión inicial?")) {
    localStorage.removeItem("torres_murcia_breeds");
    breeds = JSON.parse(JSON.stringify(BREEDS_DATA));
    renderBreeds();
    closeEditorModal();
    showToast("Datos restablecidos a la versión original.");
  }
}

function exportDataJs() {
  const jsContent = "const BREEDS_DATA = " + JSON.stringify(breeds, null, 2) + ";";
  const blob = new Blob([jsContent], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data.js";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("¡data.js descargado! Puedes reemplazarlo en la carpeta de la web.");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-5 right-5 z-50 bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2 border border-stone-700 animate-bounce";
  toast.innerHTML = `<span>✓</span> <span>${message}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

