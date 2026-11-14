# 🐾 PROYECTO: TORRES MURCIA CRIADERO - CMS & WEB OFICIAL

> **INSTRUCCIONES PARA CLAUDE:**
> Este documento contiene el estado completo, arquitectura, rutas, credenciales y funcionalidades terminadas del proyecto de la página web y CMS de **Torres Murcia Criadero Canino** (web de referencia original: `https://torresmurcia.com`). 
> Todo el código está desarrollado, probado y funcionando al 100% en local. Continúa exactamente desde este punto sin reiniciar ni eliminar código.

---

## 📌 1. DATOS DE ACCESO Y ENTORNO LOCAL
- **Ruta del Proyecto:** `C:\Users\Alvaro\Desktop\Torres_Murcia_Web\`
- **Servidor Backend:** Python Starlette / Uvicorn ASGI en el puerto `8000`
- **Comando de inicio:** `cd "C:\Users\Alvaro\Desktop\Torres_Murcia_Web" && python server.py`
- **Acceso Directo de Escritorio:** `C:\Users\Alvaro\Desktop\Panel de Control CMS.lnk`
- **URL Web Pública:** `http://127.0.0.1:8000/`
- **URL Panel de Control (CMS):** `http://127.0.0.1:8000/admin`
- **Credenciales del Administrador:**
  - **Usuario:** `admin`
  - **Contraseña:** `torres2026`
  - **Autenticación:** PBKDF2-HMAC-SHA256 con salt aleatorio. Token criptográfico de 32 bytes en cookies HTTPOnly (`tm_session`) y Bearer tokens, válido por 30 días.

---

## 🧱 2. ARQUITECTURA Y TECNOLOGÍAS
- **Backend:** `server.py` (Starlette puro con SQLite3, zero Django/Flask bloatware).
- **Base de Datos:** `database.sqlite` (Esquema relacional con tablas: `admin_users`, `admin_sessions`, `site_settings`, `page_sections`, `breeds`, `media`, `pages`, `contact_leads`, `audit_logs`).
- **Frontend Público:** `index.html` (Single Page Application con Tailwind CSS v3 vía CDN, responsive mobile-first, compatible con iPhone/Android/Desktop).
- **Editor en Vivo:** `live_editor.js` (Permite edición directa *in-place* sobre la web pública al estar logueado o con `/?edit=1`).
- **Panel CMS:** `admin/index.html` + `admin/admin.js` (Gutenberg visual blocks, biblioteca multimedia, filtros de duotono/recorte, reordenación drag & drop, SEO snippet de Google, gestión de leads de contacto).
- **Sincronización:** Cada vez que el admin publica o guarda, `server.py` escribe un archivo estático `data.js` para asegurar redundancia y compatibilidad sin base de datos activa.

---

## ✅ 3. FUNCIONALIDADES COMPLETADAS Y VERIFICADAS

### A. Catálogo Oficial de 20 Razas (Orden Exacto de Torres Murcia)
1. Pastor Alemán
2. Labrador Retriever
3. Yorkshire
4. Morkie
5. Cane Corso
6. Labradoodle
7. Perro de Agua
8. Bichón Maltés
9. Mini Pinscher
10. Maltipoo
11. Malshi
12. Dogo Alemán
13. Caniche
14. Lulú de Pomerania
15. Golden Retriever
16. Teckel
17. Pastor del Cáucaso
18. American Bully Pocket
19. Gato Sphynx
20. Chihuahua

*(Las razas Shih-Tzu y Bodeguero Andaluz se preservaron con `is_active = 0` para no perder historial).*

### B. Padres Reproductores Reales (100% Fotos Locales)
- Todas las razas tienen asignados sus padres reproductores reales con fotos locales en `img/padres/` (Kurt Cobain, Kora, Tambor, Gabriel, Thor, Tara, etc.).
- Pedigrís oficiales, pruebas de salud genéticas (HD/ED, test genéticos de ojos y corazón) y notas de temperamento.
- **Ajuste de Fotos Enteras (`object-contain`):** Todas las fotos se ajustan en recuadros centrados sin recortar orejas, hocicos ni patas.

### C. Cabecera Principal (Hero)
- **Línea Superior:** `Torres Murcia Criadero`
- **Línea Inferior:** `Amor, Dedicación y Cría Responsable` (con subrayado ondulado cálido).

### D. Secciones Integradas y Páginas
- `#sec-about_us`: Nuestra Historia y Filosofía (+20 años de experiencia).
- `#sec-happy_day`: El Día Más Feliz (galería de entregas a familias).
- `#sec-ethics_guarantee`: Compromiso y Garantía Sanitaria (vírica de 15 días y congénita por escrito).
- Páginas en BD (`pages`): `acerca-de`, `los-padres`, `el-dia-mas-feliz`, `contacto`, `politica-privacidad`.

### E. Editor Visual Gutenberg & Menú Contextual
- Toolbar flotante sobre imágenes: Alineación, Filtros (Normal, B/N, Cálido, Frío, Vintage, Alto Contraste), Enlaces, Recorte (1:1, 4:3, 16:9, Círculo, Zoom +/-), Pie de foto y Reemplazo de fotos.
- Menú contextual (`⋮`): Copiar (`Ctrl+C`), Cortar (`Ctrl+X`), Duplicar (`Ctrl+Shift+D`), Añadir antes (`Ctrl+Alt+T`), Añadir después (`Ctrl+Alt+Y`), Copiar/Pegar estilos, Bloquear (`🔒`), Renombrar, Imagen destacada, Editar HTML, Borrar (`Shift+Alt+Z`).
- Inserter de bloques: `+ Teclea / para elegir un bloque` (Imagen, Galería, Párrafo, Título, Botón, Testimonio).

### F. Biblioteca Multimedia (`media`)
- 51 imágenes locales catalogadas en base de datos.
- Subida de archivos desde PC o móvil a `/uploads/`.
- Copiar URL al portapapeles y selector modal para cualquier sección.

### G. SEO & Google Snippet
- Título: `Torres Murcia – 613 633 421`
- Metadescripción auténtica y previsualización exacta de sitelinks de Google: *Los padres, Contacto, Cane Corso, Acerca de, El día más feliz*.

---

## 🚀 4. CÓMO CONTINUAR CUALQUIER TAREA
1. El código está en `C:\Users\Alvaro\Desktop\Torres_Murcia_Web`.
2. Para comprobar que todo sigue funcionando, ejecuta:
   ```powershell
   python test_cms_v2.py
   ```
3. No reinicies la web ni sobreescribas los archivos sin mantener las 20 razas, padres y estructura ya configurada.
