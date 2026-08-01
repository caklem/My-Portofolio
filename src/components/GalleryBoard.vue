<template>
  <div class="gallery-board">
    <div class="container">
      <header class="board-header animate-on-scroll">
        <span class="board-tag">{{ tag }}</span>
        <h1 class="board-title">{{ title }}</h1>
        <p class="board-desc">{{ description }}</p>
      </header>

      <div class="gallery-section animate-on-scroll">
        <div class="gallery-toolbar">
          <h2 class="section-title">{{ galleryTitle }}</h2>
          <span class="item-count">{{ items.length }} {{ entriesLabel }}</span>
        </div>

        <div v-if="items.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/>
              <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="1.5"/>
              <path d="M21 15l-5-5L5 21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <p class="empty-text">{{ emptyText }}</p>
        </div>

        <div v-else class="gallery-grid">
          <article
            v-for="(item, index) in items"
            :key="item.id"
            class="gallery-card"
            :style="{ '--anim-delay': `${index * 0.06}s` }"
          >
            <div class="gallery-media" @click="openLightbox(item)">
              <img :src="item.image" :alt="item.caption || 'Gallery image'" loading="lazy" />
            </div>
            <div class="gallery-body">
              <p class="gallery-caption">{{ item.caption || noCaptionText }}</p>
              <time class="gallery-date">{{ formatDate(item.createdAt) }}</time>
            </div>
          </article>
        </div>
      </div>

      <div class="admin-section animate-on-scroll">
        <div v-if="!authenticated" class="login-card">
          <h2 class="login-title">{{ adminTitle }}</h2>
          <p class="login-desc">{{ adminDesc }}</p>
          <div class="login-form">
            <input
              v-model="passwordInput"
              type="password"
              :placeholder="passwordPlaceholder"
              class="login-input"
              @keyup.enter="authenticate"
            />
            <button class="btn-primary login-btn" @click="authenticate">
              {{ loginBtn }}
            </button>
          </div>
          <p v-if="authError" class="auth-error">{{ authError }}</p>
        </div>

        <template v-else>
          <div class="admin-header">
            <h2 class="section-title">{{ adminPanelTitle }}</h2>
            <button class="logout-btn" @click="logout">{{ logoutBtn }}</button>
          </div>

          <div class="settings-card">
            <button
              class="settings-toggle"
              :aria-expanded="settingsOpen"
              @click="settingsOpen = !settingsOpen"
            >
              <span class="settings-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span>{{ settingsOpen ? hideSettingsText : showSettingsText }}</span>
              <svg class="chevron" :class="{ open: settingsOpen }" width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
            <div v-show="settingsOpen" class="settings-body">
              <div class="settings-row">
                <div class="field">
                  <label for="api-key">X-Master-Key</label>
                  <input id="api-key" v-model="apiKey" type="password" autocomplete="off" :placeholder="apiKeyPlaceholder" />
                  <small>{{ apiKeyHint }}</small>
                </div>
                <div class="field">
                  <label for="bin-id">Bin ID</label>
                  <input id="bin-id" v-model="binId" type="text" :placeholder="binIdPlaceholder" />
                  <small>{{ binIdHint }}</small>
                </div>
              </div>
              <div class="settings-actions">
                <button class="btn-primary btn-sm" :disabled="loading" @click="loadBoard">
                  <span v-if="loading" class="spinner"></span>
                  <span>{{ loadBtnText }}</span>
                </button>
                <button class="btn-outline btn-sm" :disabled="loading || !apiKey" @click="createBoard">
                  {{ createBtnText }}
                </button>
              </div>
              <p v-if="settingsError" class="msg-error">{{ settingsError }}</p>
              <p v-if="settingsSuccess" class="msg-success">{{ settingsSuccess }}</p>
            </div>
          </div>

          <div class="upload-card">
            <h3 class="card-title">{{ uploadTitle }}</h3>
            <div class="field">
              <label for="caption">{{ captionLabel }}</label>
              <textarea id="caption" v-model="newCaption" rows="3" :placeholder="captionPlaceholder"></textarea>
            </div>
            <div class="image-mode">
              <button class="mode-btn" :class="{ active: imageMode === 'file' }" @click="imageMode = 'file'">{{ fileModeText }}</button>
              <button class="mode-btn" :class="{ active: imageMode === 'url' }" @click="imageMode = 'url'">{{ urlModeText }}</button>
            </div>
            <div v-if="imageMode === 'file'" class="field">
              <label for="image-file" class="file-label">{{ fileLabel }}</label>
              <input id="image-file" ref="fileInput" type="file" accept="image/*" @change="handleFileChange" />
              <small>{{ fileHint }}</small>
              <div v-if="filePreview" class="preview-box"><img :src="filePreview" alt="Preview" /></div>
            </div>
            <div v-else class="field">
              <label for="image-url">{{ urlLabel }}</label>
              <input id="image-url" v-model="imageUrl" type="url" :placeholder="urlPlaceholder" />
              <small>{{ urlHint }}</small>
              <div v-if="imageUrl" class="preview-box">
                <img :src="imageUrl" alt="Preview" @error="urlPreviewError = true" />
                <p v-if="urlPreviewError" class="preview-error">{{ urlErrorText }}</p>
              </div>
            </div>
            <p v-if="uploadError" class="msg-error">{{ uploadError }}</p>
            <button class="btn-primary btn-lg upload-submit" :disabled="saving || !canSubmit" @click="addItem">
              <span v-if="saving" class="spinner"></span>
              <span>{{ submitBtnText }}</span>
            </button>
          </div>

          <div v-if="items.length" class="admin-actions">
            <button class="btn-outline btn-sm" @click="deleteAll" :disabled="saving">{{ deleteAllText }}</button>
          </div>
        </template>
      </div>
    </div>

    <div v-if="lightboxItem" class="lightbox-backdrop" @click.self="closeLightbox">
      <button class="lightbox-close" @click="closeLightbox" aria-label="Close">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
      <img :src="lightboxItem.image" :alt="lightboxItem.caption || 'Gallery image'" class="lightbox-img" />
      <p class="lightbox-caption">{{ lightboxItem.caption || noCaptionText }}</p>
    </div>

    <div v-if="toast" class="toast" :class="toast.type">{{ toast.message }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';

const STORAGE_PREFIX = 'pp_gallery_';
const ADMIN_PASSWORD = 'halim2024';

const authenticated = ref(false);
const passwordInput = ref('');
const authError = ref('');

const apiKey = ref('');
const binId = ref('');
const settingsOpen = ref(false);
const settingsError = ref('');
const settingsSuccess = ref('');

const items = ref([]);
const loading = ref(false);
const saving = ref(false);

const newCaption = ref('');
const imageMode = ref('file');
const imageUrl = ref('');
const filePreview = ref('');
const fileData = ref('');
const urlPreviewError = ref(false);
const uploadError = ref('');
const fileInput = ref(null);

const lightboxItem = ref(null);
const toast = ref(null);

function t(en, id) {
  const lang = (typeof window !== 'undefined' && window.langUtils?.getCurrentLang?.()) || 'en';
  return lang === 'id' ? id : en;
}

const tag = computed(() => t('Gallery', 'Galeri'));
const title = computed(() => t('Image Gallery', 'Galeri Gambar'));
const description = computed(() => t(
  'A collection of moments and visuals captured throughout my journey in design and development.',
  'Kumpulan momen dan visual yang diabadikan sepanjang perjalanan saya dalam desain dan pengembangan.'
));
const galleryTitle = computed(() => t('Gallery', 'Galeri'));
const entriesLabel = computed(() => t('entries', 'entri'));
const emptyText = computed(() => t(
  'No images yet. The gallery is waiting to be filled.',
  'Belum ada gambar. Galeri sedang menunggu untuk diisi.'
));
const noCaptionText = computed(() => t('No caption', 'Tanpa keterangan'));
const adminTitle = computed(() => t('Admin Access', 'Akses Admin'));
const adminDesc = computed(() => t(
  'Enter the admin password to manage gallery content.',
  'Masukkan kata sandi admin untuk mengelola konten galeri.'
));
const passwordPlaceholder = computed(() => t('Enter password...', 'Masukkan kata sandi...'));
const loginBtn = computed(() => t('Login', 'Masuk'));
const adminPanelTitle = computed(() => t('Admin Panel', 'Panel Admin'));
const logoutBtn = computed(() => t('Logout', 'Keluar'));
const showSettingsText = computed(() => t('Storage Settings', 'Pengaturan Penyimpanan'));
const hideSettingsText = computed(() => t('Hide Settings', 'Sembunyikan'));
const apiKeyPlaceholder = computed(() => t('Paste your JSONBin X-Master-Key', 'Tempel X-Master-Key JSONBin'));
const apiKeyHint = computed(() => t('Your key is stored only in this browser.', 'Kunci Anda hanya disimpan di browser ini.'));
const binIdPlaceholder = computed(() => t('Optional: existing Bin ID', 'Opsional: Bin ID yang sudah ada'));
const binIdHint = computed(() => t('Leave empty to create a new bin.', 'Kosongkan untuk membuat bin baru.'));
const loadBtnText = computed(() => t('Load Board', 'Muat Board'));
const createBtnText = computed(() => t('Create New Bin', 'Buat Bin Baru'));
const uploadTitle = computed(() => t('Add New Entry', 'Tambah Entri Baru'));
const captionLabel = computed(() => t('Caption / Text', 'Keterangan / Teks'));
const captionPlaceholder = computed(() => t('Write something about this image...', 'Tulis sesuatu tentang gambar ini...'));
const fileModeText = computed(() => t('Upload File', 'Upload File'));
const urlModeText = computed(() => t('Image URL', 'URL Gambar'));
const fileLabel = computed(() => t('Choose Image', 'Pilih Gambar'));
const fileHint = computed(() => t('Images are resized & compressed for JSONBin limits.', 'Gambar diubah ukuran & dikompresi untuk batas JSONBin.'));
const urlLabel = computed(() => t('Image URL', 'URL Gambar'));
const urlPlaceholder = computed(() => t('https://example.com/image.jpg', 'https://contoh.com/gambar.jpg'));
const urlHint = computed(() => t('Use a direct image link.', 'Gunakan tautan gambar langsung.'));
const urlErrorText = computed(() => t('Could not load image preview.', 'Tidak dapat memuat pratinjau gambar.'));
const submitBtnText = computed(() => t('Add to Gallery', 'Tambah ke Galeri'));
const deleteAllText = computed(() => t('Delete All Entries', 'Hapus Semua Entri'));

const canSubmit = computed(() => apiKey.value && binId.value && (fileData.value || imageUrl.value.trim()));

watch(imageMode, () => {
  filePreview.value = '';
  fileData.value = '';
  imageUrl.value = '';
  urlPreviewError.value = false;
  uploadError.value = '';
  if (fileInput.value) fileInput.value.value = '';
});

watch(imageUrl, () => { urlPreviewError.value = false; });

onMounted(() => {
  apiKey.value = localStorage.getItem(STORAGE_PREFIX + 'apiKey') || '';
  binId.value = localStorage.getItem(STORAGE_PREFIX + 'binId') || '';
  authenticated.value = sessionStorage.getItem(STORAGE_PREFIX + 'auth') === '1';
  if (authenticated.value && apiKey.value && binId.value) loadBoard();
});

function authenticate() {
  if (passwordInput.value === ADMIN_PASSWORD) {
    authenticated.value = true;
    sessionStorage.setItem(STORAGE_PREFIX + 'auth', '1');
    authError.value = '';
    passwordInput.value = '';
    if (apiKey.value && binId.value) loadBoard();
  } else {
    authError.value = t('Incorrect password.', 'Kata sandi salah.');
  }
}

function logout() {
  authenticated.value = false;
  sessionStorage.removeItem(STORAGE_PREFIX + 'auth');
}

function showToast(message, type = 'success') {
  toast.value = { message, type };
  setTimeout(() => { toast.value = null; }, 3000);
}

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString();
}

function handleFileChange(e) {
  const file = e.target.files[0];
  if (!file) return;
  urlPreviewError.value = false;
  uploadError.value = '';
  if (file.size > 5 * 1024 * 1024) {
    uploadError.value = 'File is too large. Max 5MB.';
    return;
  }
  resizeAndCompress(file, 900, 0.75, (base64) => {
    const sizeKB = Math.round((base64.length * 0.75) / 1024);
    if (sizeKB > 90) {
      uploadError.value = `Compressed image is ~${sizeKB}KB. JSONBin limit is ~100KB. Use a smaller image or URL.`;
    }
    fileData.value = base64;
    filePreview.value = base64;
  });
}

function resizeAndCompress(file, maxWidth, quality, callback) {
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const canvas = document.createElement('canvas');
    let w = img.width, h = img.height;
    if (w > maxWidth) { h = Math.round(h * (maxWidth / w)); w = maxWidth; }
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    callback(canvas.toDataURL('image/jpeg', quality));
  };
  img.onerror = () => { URL.revokeObjectURL(url); uploadError.value = 'Failed to read image.'; };
  img.src = url;
}

async function apiCall(url, method, body = null) {
  const headers = { 'Content-Type': 'application/json', 'X-Master-Key': apiKey.value };
  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed: ${res.status}`);
  return data;
}

async function createBoard() {
  if (!apiKey.value) { settingsError.value = 'API key required.'; return; }
  settingsError.value = ''; settingsSuccess.value = ''; loading.value = true;
  try {
    const data = await apiCall('https://api.jsonbin.io/v3/b', 'POST', { items: [], createdAt: new Date().toISOString() });
    const id = data.metadata?.id;
    if (!id) throw new Error('No bin ID returned.');
    binId.value = id;
    localStorage.setItem(STORAGE_PREFIX + 'apiKey', apiKey.value);
    localStorage.setItem(STORAGE_PREFIX + 'binId', id);
    items.value = [];
    settingsSuccess.value = `Created bin: ${id}`;
    settingsOpen.value = false;
    showToast('Board created.');
  } catch (err) { settingsError.value = err.message; }
  finally { loading.value = false; }
}

async function loadBoard() {
  if (!apiKey.value || !binId.value) { settingsError.value = 'API key and Bin ID required.'; return; }
  settingsError.value = ''; settingsSuccess.value = ''; loading.value = true;
  try {
    const data = await apiCall(`https://api.jsonbin.io/v3/b/${binId.value}/latest`, 'GET');
    const record = data.record || data;
    items.value = Array.isArray(record.items) ? record.items : [];
    localStorage.setItem(STORAGE_PREFIX + 'apiKey', apiKey.value);
    localStorage.setItem(STORAGE_PREFIX + 'binId', binId.value);
    settingsOpen.value = false;
    showToast('Board loaded.');
  } catch (err) { settingsError.value = err.message; }
  finally { loading.value = false; }
}

async function persistItems() {
  if (!apiKey.value || !binId.value) { uploadError.value = 'Configure storage first.'; return; }
  saving.value = true; uploadError.value = '';
  try {
    await apiCall(`https://api.jsonbin.io/v3/b/${binId.value}`, 'PUT', { items: items.value, updatedAt: new Date().toISOString() });
  } catch (err) { uploadError.value = err.message; throw err; }
  finally { saving.value = false; }
}

async function addItem() {
  if (!canSubmit.value) return;
  uploadError.value = '';
  const image = imageMode.value === 'file' ? fileData.value : imageUrl.value.trim();
  if (!image) return;
  const newItem = { id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36), caption: newCaption.value.trim(), image, createdAt: new Date().toISOString() };
  const nextItems = [newItem, ...items.value];
  try {
    await testPayloadSize(nextItems);
    items.value = nextItems;
    await persistItems();
    resetForm();
    showToast('Entry added.');
  } catch (err) { uploadError.value = err.message; }
}

function testPayloadSize(nextItems) {
  const sizeKB = Math.round(JSON.stringify({ items: nextItems }).length / 1024);
  if (sizeKB > 100) return Promise.reject(new Error(`Payload ~${sizeKB}KB exceeds JSONBin limit (100KB). Use smaller images or URLs.`));
  return Promise.resolve();
}

function resetForm() {
  newCaption.value = ''; imageUrl.value = ''; fileData.value = ''; filePreview.value = '';
  urlPreviewError.value = false; uploadError.value = '';
  if (fileInput.value) fileInput.value.value = '';
}

function openLightbox(item) { lightboxItem.value = item; }
function closeLightbox() { lightboxItem.value = null; }

async function deleteAll() {
  if (!confirm('Delete ALL entries? This cannot be undone.')) return;
  saving.value = true;
  try { items.value = []; await persistItems(); showToast('All entries deleted.'); }
  catch (err) { uploadError.value = err.message; }
  finally { saving.value = false; }
}
</script>

<style scoped>
.gallery-board {
  min-height: 100vh;
  padding: 140px 0 100px;
  background: var(--bg-primary);
  color: var(--text-primary);
  transition: var(--theme-transition);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
}

.board-header {
  text-align: center;
  margin-bottom: 3.5rem;
}

.board-tag {
  display: inline-block;
  padding: 0.35rem 1rem;
  border-radius: var(--rounded-pill);
  background: var(--primary-color);
  color: var(--on-primary);
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.board-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 900;
  line-height: 1.1;
  margin: 0 0 1rem;
}

.board-desc {
  max-width: 640px;
  margin: 0 auto;
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.7;
}

/* ── Gallery Grid ── */
.gallery-section {
  margin-bottom: 3.5rem;
}

.gallery-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.75rem;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.section-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  margin: 0;
}

.item-count {
  color: var(--text-tertiary);
  font-size: 0.9rem;
  font-weight: 600;
}

.empty-state {
  text-align: center;
  padding: 4rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
}

.empty-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: var(--rounded-xl);
  background: var(--bg-tertiary);
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.empty-text {
  color: var(--text-secondary);
  font-size: 1rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.gallery-card {
  background: var(--bg-card);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: var(--theme-transition);
  animation: fadeInUp 0.5s cubic-bezier(0.23, 1, 0.32, 1) both;
  animation-delay: var(--anim-delay, 0s);
}

.gallery-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.gallery-media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--bg-tertiary);
  cursor: pointer;
}

.gallery-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.gallery-card:hover .gallery-media img {
  transform: scale(1.04);
}

.gallery-body {
  padding: 1rem 1.25rem;
}

.gallery-caption {
  margin: 0 0 0.4rem;
  font-size: 0.95rem;
  line-height: 1.5;
  word-break: break-word;
}

.gallery-date {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  font-weight: 600;
}

/* ── Admin: Login ── */
.admin-section {
  margin-bottom: 2rem;
}

.login-card {
  background: var(--bg-card);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
  padding: 2rem;
  text-align: center;
  box-shadow: var(--shadow-md);
}

.login-title {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 800;
  margin: 0 0 0.5rem;
}

.login-desc {
  color: var(--text-secondary);
  margin: 0 0 1.25rem;
  font-size: 0.95rem;
}

.login-form {
  display: flex;
  gap: 0.75rem;
  max-width: 420px;
  margin: 0 auto;
}

.login-input {
  flex: 1;
  padding: 0.65rem 1rem;
  border-radius: var(--rounded-lg);
  border: 1px solid var(--border-primary);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.95rem;
  min-height: 44px;
  transition: var(--theme-transition);
}

.login-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--border-accent);
}

.login-btn {
  min-height: 44px;
  white-space: nowrap;
}

.auth-error {
  color: #ff6b6b;
  font-size: 0.85rem;
  margin-top: 0.75rem;
}

/* ── Admin: Header ── */
.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.logout-btn {
  padding: 0.45rem 1rem;
  border-radius: var(--rounded-lg);
  border: 1px solid var(--border-primary);
  background: transparent;
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  min-height: 38px;
  transition: var(--theme-transition);
}

.logout-btn:hover {
  border-color: #ff6b6b;
  color: #ff6b6b;
}

/* ── Admin: Cards ── */
.settings-card,
.upload-card {
  background: var(--bg-card);
  border: 1px solid var(--border-primary);
  border-radius: var(--rounded-xl);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow-md);
  transition: var(--theme-transition);
}

.settings-toggle {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  padding: 0.25rem 0;
  min-height: 44px;
  text-align: left;
}

.settings-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--rounded-md);
  background: var(--bg-tertiary);
  color: var(--primary-color);
}

.chevron { margin-left: auto; transition: transform 0.3s ease; color: var(--text-secondary); }
.chevron.open { transform: rotate(180deg); }

.settings-body {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-primary);
}

.settings-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.settings-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
  margin: 0 0 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.25rem;
}

.field label {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.field input,
.field textarea {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: var(--rounded-lg);
  border: 1px solid var(--border-primary);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.95rem;
  transition: var(--theme-transition);
}

.field input::placeholder,
.field textarea::placeholder { color: var(--text-muted); }

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px var(--border-accent);
}

.field small { color: var(--text-tertiary); font-size: 0.8rem; }

.image-mode {
  display: inline-flex;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
  background: var(--bg-tertiary);
  padding: 0.35rem;
  border-radius: var(--rounded-lg);
}

.mode-btn {
  padding: 0.5rem 1rem;
  border-radius: var(--rounded-md);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: var(--theme-transition);
  min-height: 40px;
}

.mode-btn.active {
  background: var(--bg-card);
  color: var(--primary-color);
  box-shadow: var(--shadow-sm);
}

.preview-box {
  margin-top: 0.75rem;
  border-radius: var(--rounded-lg);
  overflow: hidden;
  border: 1px solid var(--border-primary);
  max-width: 320px;
}

.preview-box img { width: 100%; height: auto; display: block; }

.msg-error, .preview-error { color: #ff6b6b; font-size: 0.9rem; margin-top: 0.75rem; line-height: 1.5; }
.msg-success { color: var(--primary-color); font-size: 0.9rem; margin-top: 0.75rem; line-height: 1.5; }

.upload-submit { width: 100%; }

.admin-actions { text-align: right; margin-top: 0.5rem; }

/* ── Lightbox ── */
.lightbox-backdrop {
  position: fixed; inset: 0; z-index: 10010;
  background: rgba(0, 0, 0, 0.92);
  display: flex; align-items: center; justify-content: center;
  flex-direction: column; padding: 2rem;
}

.lightbox-close {
  position: absolute; top: 1.25rem; right: 1.25rem;
  width: 44px; height: 44px; border-radius: var(--rounded-lg);
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: transparent; color: #fff; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: var(--theme-transition);
}

.lightbox-close:hover { background: rgba(255, 255, 255, 0.1); }

.lightbox-img {
  max-width: 90vw; max-height: 80vh;
  border-radius: var(--rounded-xl); object-fit: contain;
}

.lightbox-caption {
  color: rgba(255, 255, 255, 0.7);
  margin-top: 1rem; font-size: 0.95rem; text-align: center;
}

/* ── Toast ── */
.toast {
  position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 10011;
  padding: 0.85rem 1.25rem; border-radius: var(--rounded-lg);
  font-weight: 700; font-size: 0.9rem; box-shadow: var(--shadow-lg);
  animation: slideInRight 0.3s ease;
}

.toast.success { background: var(--primary-color); color: var(--on-primary); }
.toast.error { background: #ff6b6b; color: #fff; }

.spinner {
  width: 18px; height: 18px; border: 2px solid currentColor;
  border-bottom-color: transparent; border-radius: 50%;
  display: inline-block; animation: spin 1s linear infinite; margin-right: 0.5rem;
}

@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(100px); }
  to { opacity: 1; transform: translateX(0); }
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .gallery-board { padding: 120px 0 80px; }
  .container { padding: 0 1rem; }
  .settings-row { grid-template-columns: 1fr; }
  .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem; }
  .login-form { flex-direction: column; }
  .login-btn { width: 100%; }
}

@media (max-width: 480px) {
  .gallery-board { padding: 110px 0 60px; }
  .container { padding: 0 0.75rem; }
  .settings-card, .upload-card { padding: 1.25rem; }
  .gallery-grid { grid-template-columns: 1fr; }
}
</style>

<style>
.btn-sm { padding: 0.5rem 1rem; font-size: 0.85rem; min-height: 40px; }
.btn-lg { padding: 0.75rem 1.75rem; font-size: 1rem; min-height: 48px; }
</style>
