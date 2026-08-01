<template>
  <header class="header">
    <div class="container">
      <div class="nav-wrapper">
        <!-- Logo -->
        <div class="logo">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="var(--primary-color)"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="var(--primary-color)" stroke-width="2" fill="none"/>
            </svg>
          </div>
          <span class="logo-text">
            <span class="logo-full">Mohammad Halim Perdana</span>
            <span class="logo-short">M. Halim</span>
          </span>
        </div>

        <!-- Mobile Backdrop -->
        <div
          v-if="isMobile && mobileMenuOpen"
          class="mobile-backdrop"
          @click="closeMobileMenu"
          @touchstart.passive="closeMobileMenu"
        ></div>

        <!-- Navigation Menu -->
        <nav :class="['nav', { 'mobile-open': mobileMenuOpen }]">
          <button
            v-if="isMobile"
            class="mobile-close-btn"
            @click="closeMobileMenu"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>

          <a
            v-for="link in navLinks"
            :key="link.id"
            :href="link.href"
            :class="['nav-link', { active: activeLink === link.id }]"
            @click="handleNavClick(link)"
          >
            {{ navTranslations[currentLang][link.key] }}
          </a>

          <div v-if="isMobile" class="mobile-lang" role="group" aria-label="Mobile language selector">
            <button
              v-for="lang in languages"
              :key="`mobile-${lang}`"
              class="mobile-lang-btn"
              :class="{ active: currentLang === lang }"
              @click="setLanguage(lang)"
            >
              {{ lang === 'en' ? 'English' : 'Bahasa' }}
            </button>
          </div>

        </nav>

        <!-- Right side actions -->
        <div class="nav-actions">
          <!-- Language Selector -->
          <div class="global-lang-wrap">
            <button
              class="global-lang"
              :aria-expanded="langMenuOpen ? 'true' : 'false'"
              @click="toggleLangMenu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" stroke-width="1.2"/>
                <path d="M2 12h20" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
                <path d="M12 2c2.5 4 2.5 12 0 16M12 2c-2.5 4-2.5 12 0 16" stroke="currentColor" stroke-width="0.8" stroke-linecap="round"/>
              </svg>
              <span class="lang-label">{{ currentLang.toUpperCase() }}</span>
            </button>

            <div :class="['lang-menu', { open: langMenuOpen }]" role="menu">
              <button
                v-for="lang in languages"
                :key="lang"
                class="global-lang-btn"
                role="menuitem"
                :aria-pressed="currentLang === lang"
                @click="setLanguage(lang)"
              >
                {{ lang === 'en' ? 'English' : 'Bahasa' }}
              </button>
            </div>
          </div>

          <!-- Hire Me button (desktop only) -->
          <a href="/#contact" class="hire-btn" @click="!isMobile && handleNavClick({ id: 'contact' })">
            <span>{{ navTranslations[currentLang].hire }}</span>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2"/>
            </svg>
          </a>

          <!-- Hamburger Menu -->
          <button
            v-show="!mobileMenuOpen"
            class="hamburger"
            @click="toggleMobileMenu"
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted } from 'vue';
import { useGrid } from 'vue-screen';

const mobileMenuOpen = ref(false);
const langMenuOpen = ref(false);
const currentLang = ref('en');
const activeLink = ref('home');
let handleLangChange;
let handleScroll;

const grid = useGrid({
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  mobile: (state) => !state.lg,
});
const isMobile = computed(() => grid.mobile);

const languages = ['en', 'id'];

// Translations for nav links
const navTranslations = {
  en: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    gallery: 'Gallery',
    hire: 'Hire Me'
  },
  id: {
    home: 'Beranda',
    about: 'Tentang',
    experience: 'Pengalaman',
    projects: 'Proyek',
    skills: 'Keahlian',
    contact: 'Kontak',
    gallery: 'Galeri',
    hire: 'Hubungi Saya'
  }
};

const navLinks = [
  { id: 'home', key: 'home', href: '/#home' },
  { id: 'about', key: 'about', href: '/#about' },
  { id: 'experience', key: 'experience', href: '/experience' },
  { id: 'projects', key: 'projects', href: '/#projects' },
  { id: 'skills', key: 'skills', href: '/#skills' },
  { id: 'gallery', key: 'gallery', href: '/gallery' },
  { id: 'contact', key: 'contact', href: '/#contact' }
];

const toggleMobileMenu = () => {
  if (isMobile.value) {
    mobileMenuOpen.value = !mobileMenuOpen.value;
    langMenuOpen.value = false; // Close lang menu when opening mobile menu
  }
};

const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
  langMenuOpen.value = false;
};

const toggleLangMenu = (e) => {
  e.stopPropagation();
  langMenuOpen.value = !langMenuOpen.value;
};

const setLanguage = (lang) => {
  currentLang.value = lang;
  localStorage.setItem('siteLang', lang);
  window.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));
  langMenuOpen.value = false;
};

watch(mobileMenuOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

watch(isMobile, (mobile) => {
  if (!mobile) {
    mobileMenuOpen.value = false;
    langMenuOpen.value = false;
  }
});

const handleNavClick = (link) => {
  if (link.href.startsWith('/#')) {
    activeLink.value = link.id;
  } else if (link.href === '/experience') {
    activeLink.value = 'experience';
  } else if (link.href === '/gallery') {
    activeLink.value = 'gallery';
  }
  closeMobileMenu();
};

const handleOutsideClick = (e) => {
  const langWrap = document.querySelector('.global-lang-wrap');
  if (langWrap && !langWrap.contains(e.target)) {
    langMenuOpen.value = false;
  }
};

const handleEscape = (e) => {
  if (e.key === 'Escape') {
    mobileMenuOpen.value = false;
    langMenuOpen.value = false;
  }
};

onMounted(() => {
  const saved = localStorage.getItem('siteLang') || 'en';
  currentLang.value = saved;

  // Set initial active link based on current path
  if (window.location.pathname.includes('/experience')) {
    activeLink.value = 'experience';
  } else if (window.location.pathname.includes('/gallery')) {
    activeLink.value = 'gallery';
  } else if (window.location.hash) {
    const hash = window.location.hash.substring(1);
    if (navLinks.some(link => link.id === hash)) {
      activeLink.value = hash;
    }
  }

  document.addEventListener('click', handleOutsideClick);
  document.addEventListener('keydown', handleEscape);

  // Scrollspy logic
  handleScroll = () => {
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      return;
    }

    const sections = [
      { id: 'home', target: 'home' },
      { id: 'about', target: 'about' },
      { id: 'experience-home', target: 'experience' },
      { id: 'projects', target: 'projects' },
      { id: 'skills', target: 'skills' },
      { id: 'contact', target: 'contact' }
    ];
    
    let current = activeLink.value;

    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) {
        const rect = element.getBoundingClientRect();
        // 150px threshold from top accounts for header height
        if (rect.top <= 150) {
          current = section.target;
        }
      }
    }

    // Special case for bottom of page
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
      current = 'contact';
    }

    if (current && activeLink.value !== current) {
      activeLink.value = current;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  // Trigger once on mount
  handleScroll();

  // Listen for language changes from other components
  handleLangChange = (e) => {
    const newLang = e.detail?.lang || 'en';
    currentLang.value = newLang;
  };
  window.addEventListener('langChanged', handleLangChange);
});

onUnmounted(() => {
  if (handleLangChange) {
    window.removeEventListener('langChanged', handleLangChange);
  }
  document.removeEventListener('click', handleOutsideClick);
  document.removeEventListener('keydown', handleEscape);
  window.removeEventListener('scroll', handleScroll);
  document.body.style.overflow = '';
});
</script>

<style scoped>
.header {
  --header-pad-x: 2rem;
  --header-row-pad-y: 1rem;
  --header-gap: 1.5rem;
  --header-action-gap: 0.5rem;
  --header-logo-gap: 0.75rem;
  --header-logo-icon-size: 32px;
  --header-logo-text-size: 1rem;
  --header-logo-text-max: 100%;
  --header-control-size: 44px;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 9999;
  backdrop-filter: blur(14px);
  background: var(--header-bg, var(--bg-primary));
  border-bottom: 1px solid var(--border-primary);
  transition: var(--theme-transition);
}

[data-theme="dark"] .header {
  --header-bg: rgba(14, 15, 12, 0.96);
}

[data-theme="light"] .header {
  --header-bg: rgba(255, 255, 255, 0.95);
}

.header,
.header *,
.header *::before,
.header *::after {
  box-sizing: border-box;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--header-pad-x);
  width: 100%;
}

.nav-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--header-row-pad-y) 0;
  gap: var(--header-gap);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--header-logo-gap);
  color: var(--text-primary);
  font-weight: 700;
  font-size: 1.25rem;
  flex-shrink: 0;
  text-decoration: none;
}

.logo-icon {
  width: var(--header-logo-icon-size);
  height: var(--header-logo-icon-size);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo-icon svg {
  width: 100%;
  height: 100%;
}

.logo-text {
  color: var(--primary-color);
  max-width: var(--header-logo-text-max);
  font-size: var(--header-logo-text-size);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.logo-full {
  display: inline;
}

.logo-short {
  display: none;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2rem;
  flex: 1;
  justify-content: center;
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  position: relative;
  transition: var(--theme-transition);
}

.nav-link:hover,
.nav-link.active {
  color: var(--primary-color);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary-color);
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: var(--header-action-gap);
  flex-shrink: 0;
  position: relative;
  z-index: 10002;
}

.global-lang-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  z-index: 10003;
}

.global-lang {
  display: inline-flex;
  gap: 0.3rem;
  align-items: center;
  padding: 0.25rem 0.4rem;
  border-radius: var(--rounded-md);
  background: var(--bg-tertiary);
  border: 1px solid var(--border-primary);
  color: var(--text-secondary);
  cursor: pointer;
  width: var(--header-control-size);
  height: var(--header-control-size);
  min-width: var(--header-control-size);
  min-height: var(--header-control-size);
  justify-content: center;
  transition: var(--theme-transition);
}

.global-lang:hover,
.global-lang[aria-expanded="true"] {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.global-lang svg {
  width: 16px;
  height: 16px;
  color: var(--primary-color);
}

.lang-label {
  font-weight: 700;
  font-size: 0.72rem;
  letter-spacing: 0.5px;
  color: var(--text-secondary);
}

.global-lang:hover .lang-label {
  color: var(--primary-color);
}

.lang-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  background: var(--bg-card);
  border: 1px solid var(--border-primary);
  padding: 0.4rem;
  border-radius: var(--rounded-md);
  min-width: 120px;
  z-index: 10004;
  box-shadow: var(--shadow-md);
  display: none;
}

.lang-menu.open {
  display: block;
}

.global-lang-btn {
  display: flex;
  align-items: center;
  width: 100%;
  text-align: left;
  padding: 0.5rem 0.75rem;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-weight: 600;
  cursor: pointer;
  border-radius: var(--rounded-sm);
  min-height: 44px;
  font-size: 0.9rem;
  transition: var(--theme-transition);
}

.global-lang-btn:hover {
  background: var(--bg-tertiary);
  color: var(--primary-color);
}

.hire-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1.25rem;
  background: var(--primary-color);
  color: var(--on-primary);
  text-decoration: none;
  border-radius: var(--rounded-xl);
  font-weight: 700;
  font-size: 0.85rem;
  transition: var(--theme-transition);
  border: none;
  cursor: pointer;
  font-family: var(--font-body);
  min-height: 44px;
}

.hire-btn:hover {
  background: var(--primary-hover);
  transform: translateY(-2px);
}

.hire-btn svg {
  width: 16px;
  height: 16px;
  transition: transform 0.3s ease;
}

.hire-btn:hover svg {
  transform: translateX(3px);
}

.hamburger {
  display: none;
  flex-direction: column;
  cursor: pointer;
  gap: 5px;
  padding: 0.5rem;
  border-radius: var(--rounded-sm);
  background: transparent;
  border: none;
  transition: var(--theme-transition);
  width: var(--header-control-size);
  height: var(--header-control-size);
  min-width: var(--header-control-size);
  min-height: var(--header-control-size);
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
}

.hamburger:hover {
  background: var(--bg-tertiary);
}

.hamburger span {
  width: 22px;
  height: 2.5px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.mobile-lang {
  display: none;
}

@media (max-width: 1024px) {
  .header {
    --header-pad-x: 0.9rem;
    --header-row-pad-y: 0.7rem;
    --header-gap: 0.45rem;
    --header-action-gap: 0.3rem;
    --header-logo-gap: 0.45rem;
    --header-logo-icon-size: 24px;
    --header-logo-text-size: 0.86rem;
    --header-logo-text-max: 100%;
    --header-control-size: 42px;
  }

  .nav-wrapper {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: var(--header-gap);
  }

  .logo {
    width: 100%;
  }

  .nav-actions {
    justify-self: end;
  }

  .nav {
    display: none;
  }

  .hire-btn {
    display: none;
  }

  .hamburger {
    display: inline-flex;
  }

  .mobile-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 9999;
    animation: fadeIn 0.3s ease;
  }

  .nav.mobile-open {
    display: flex;
    position: fixed;
    top: 0;
    right: 0;
    width: min(85dvw, 320px);
    height: 100dvh;
    flex-direction: column;
    background: var(--bg-primary);
    padding: 24px 20px 24px 20px;
    z-index: 10000;
    animation: slideInFromRight 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    overflow-y: auto;
    justify-content: flex-start;
    align-items: stretch;
    gap: 10px;
    box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
  }

  .nav.mobile-open .mobile-close-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: flex-end;
    width: 40px;
    height: 40px;
    min-width: 40px;
    min-height: 40px;
    margin-bottom: 8px;
    background: transparent;
    border: 1px solid var(--border-primary);
    border-radius: var(--rounded-lg);
    color: var(--text-secondary);
    cursor: pointer;
    transition: var(--theme-transition);
    padding: 0;
  }

  .nav.mobile-open .mobile-close-btn:hover {
    background: var(--bg-tertiary);
    color: var(--primary-color);
    border-color: var(--primary-color);
  }

  .nav.mobile-open .nav-link {
    width: 100%;
    padding: 12px 20px;
    margin: 3px 0;
    font-size: 0.95rem;
    color: var(--text-primary);
    background: var(--bg-card);
    border: 1px solid var(--border-primary);
    border-radius: var(--rounded-lg);
    text-decoration: none;
    text-align: center;
    transition: var(--theme-transition);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav.mobile-open .nav-link:hover,
  .nav.mobile-open .nav-link.active {
    background: var(--primary-color);
    color: var(--on-primary);
    border-color: transparent;
    transform: translateY(-2px);
  }

  .nav.mobile-open .mobile-lang {
    display: flex;
    width: 100%;
    gap: 0.6rem;
    margin-top: 0.5rem;
  }

  .nav.mobile-open .mobile-lang-btn {
    flex: 1;
    min-height: 44px;
    border-radius: var(--rounded-lg);
    border: 1px solid var(--border-primary);
    background: var(--bg-card);
    color: var(--text-primary);
    font-weight: 700;
    cursor: pointer;
    transition: var(--theme-transition);
  }

  .nav.mobile-open .mobile-lang-btn.active {
    background: var(--primary-color);
    color: var(--on-primary);
    border-color: transparent;
  }

  .lang-label {
    display: none;
  }
}

@media (max-width: 768px) {
  .header {
    --header-pad-x: 0.75rem;
    --header-logo-icon-size: 22px;
    --header-logo-text-size: 0.8rem;
    --header-logo-text-max: 170px;
    --header-control-size: 40px;
  }

  .global-lang-wrap {
    display: none;
  }
}

@media (max-width: 480px) {
  .header {
    --header-pad-x: 0.65rem;
    --header-logo-gap: 0.35rem;
    --header-action-gap: 0.12rem;
    --header-logo-icon-size: 20px;
    --header-logo-text-size: 0.75rem;
    --header-logo-text-max: 150px;
  }

  .nav.mobile-open {
    width: min(88dvw, 300px);
    padding: 20px 16px 20px 16px;
  }

  .nav.mobile-open .nav-link {
    padding: 10px 16px;
    font-size: 0.9rem;
  }
}

@media (max-width: 390px) {
  .header {
    --header-pad-x: 0.55rem;
    --header-logo-icon-size: 18px;
    --header-logo-text-size: 0.72rem;
    --header-logo-text-max: none;
  }

  .hamburger span {
    width: 18px;
    height: 2px;
  }
}

@media (max-width: 390px) {
  .logo-full {
    display: none;
  }

  .logo-short {
    display: inline;
  }
}

@media (max-width: 360px) {
  .header {
    --header-pad-x: 0.45rem;
    --header-logo-text-size: 0.65rem;
    --header-logo-text-max: none;
    --header-logo-icon-size: 18px;
    --header-control-size: 38px;
    --header-action-gap: 0.05rem;
  }

  .nav.mobile-open {
    width: min(90dvw, 280px);
    padding: 16px 14px 16px 14px;
  }

  .nav.mobile-open .nav-link {
    font-size: 0.85rem;
    padding: 10px 14px;
    min-height: 42px;
  }

  .hamburger span {
    width: 18px;
    height: 2px;
  }
}

@keyframes slideInFromRight {
  from { opacity: 0; transform: translateX(100%); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
