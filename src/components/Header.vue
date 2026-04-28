<template>
  <header class="header">
    <div class="container">
      <div class="nav-wrapper">
        <!-- Logo -->
        <div class="logo">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="url(#gradient1)"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="url(#gradient2)" stroke-width="2" fill="none"/>
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:#4FA9DB"/>
                  <stop offset="100%" style="stop-color:#3590C0"/>
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:#4FA9DB"/>
                  <stop offset="100%" style="stop-color:#3590C0"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span class="logo-text">
            <span class="logo-full">Mohammad Halim Perdana</span>
            <span class="logo-short">M. Halim</span>
          </span>
        </div>

        <!-- Navigation Menu -->
        <nav :class="['nav', { 'mobile-open': mobileMenuOpen }]">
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
            :class="['hamburger', { active: mobileMenuOpen }]"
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
    hire: 'Hire Me'
  },
  id: {
    home: 'Beranda',
    about: 'Tentang',
    experience: 'Pengalaman',
    projects: 'Proyek',
    skills: 'Keahlian',
    contact: 'Kontak',
    hire: 'Hubungi Saya'
  }
};

const navLinks = [
  { id: 'home', key: 'home', href: '/#home' },
  { id: 'about', key: 'about', href: '/#about' },
  { id: 'experience', key: 'experience', href: '/experience' },
  { id: 'projects', key: 'projects', href: '/#projects' },
  { id: 'skills', key: 'skills', href: '/#skills' },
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

  document.addEventListener('click', handleOutsideClick);
  document.addEventListener('keydown', handleEscape);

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
  document.body.style.overflow = '';
});
</script>

<style scoped>
.header {
  --header-bg: rgba(255, 255, 255, 0.96);
  --header-border: #bfdbfe;
  --header-text: #1e293b;
  --header-text-strong: #0f172a;
  --header-accent: #4FA9DB;
  --header-accent-strong: #3590C0;
  --header-soft: #D0F0FF;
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
  background: var(--header-bg);
  border-bottom: 1px solid var(--header-border);
  box-shadow: 0 10px 30px rgba(79, 169, 219, 0.12);
  overflow: visible;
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
  overflow: visible;
}

.nav-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: nowrap;
  padding: var(--header-row-pad-y) 0;
  gap: var(--header-gap);
  min-width: 0;
  position: relative;
  overflow: visible;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--header-logo-gap);
  color: var(--header-text-strong);
  font-weight: 700;
  font-size: 1.25rem;
  flex: 0 0 auto;
  min-width: 0;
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
  background: linear-gradient(135deg, #4FA9DB, #3590C0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  min-width: 0;
}

.nav-link {
  color: #1e293b;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  position: relative;
  transition: color 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
  color: #4FA9DB;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(135deg, #4FA9DB, #3590C0);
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
  flex: 0 0 auto;
  min-width: 0;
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
  gap: 0.4rem;
  align-items: center;
  padding: 0.28rem 0.45rem;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #1e293b;
  cursor: pointer;
  width: var(--header-control-size);
  height: var(--header-control-size);
  min-width: var(--header-control-size);
  min-height: var(--header-control-size);
  justify-content: center;
  transition: all 0.3s ease;
}

.global-lang:hover,
.global-lang[aria-expanded="true"] {
  background: #dbeafe;
  color: #4FA9DB;
  border-color: #4FA9DB;
  box-shadow: 0 8px 20px rgba(79, 169, 219, 0.25);
}

.global-lang svg {
  width: 16px;
  height: 16px;
  color: #4FA9DB;
}

.lang-label {
  font-weight: 700;
  font-size: 0.75rem;
  letter-spacing: 0.5px;
  margin-left: 0.25rem;
  color: #1e293b;
}

.lang-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  background: #ffffff;
  border: 1px solid var(--header-border);
  padding: 0.4rem;
  border-radius: 8px;
  min-width: 120px;
  z-index: 10004;
  box-shadow: 0 10px 28px rgba(78, 165, 207, 0.16);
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
  padding: 0.6rem 0.8rem;
  background: transparent;
  border: none;
  color: #1e293b;
  font-weight: 600;
  cursor: pointer;
  border-radius: 6px;
  min-height: 44px;
  transition: all 0.2s ease;
}

.global-lang-btn:hover {
  background: #dbeafe;
  color: #4FA9DB;
  font-weight: 700;
}

.hire-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #4FA9DB, #3590C0);
  color: #ffffff;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 700;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 10px 24px rgba(79, 169, 219, 0.3);
  position: relative;
  overflow: hidden;
  border: none;
  cursor: pointer;
}

.hire-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 32px rgba(79, 169, 219, 0.4);
  background: linear-gradient(135deg, #3590C0, #2E7A9B);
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
  border-radius: 8px;
  background: transparent;
  border: none;
  transition: all 0.3s ease;
  width: var(--header-control-size);
  height: var(--header-control-size);
  min-width: var(--header-control-size);
  min-height: var(--header-control-size);
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
}

.hamburger:hover {
  background: #dbeafe;
}

.hamburger span {
  width: 24px;
  height: 2.5px;
  background: linear-gradient(135deg, #4FA9DB, #3590C0);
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

/* Mobile responsive */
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

  .header,
  .container,
  .nav-wrapper,
  .logo,
  .nav-actions {
    min-width: 0;
    box-sizing: border-box;
  }

  .container {
    overflow: visible;
  }

  .nav-wrapper {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: var(--header-gap);
  }

  .logo {
    width: 100%;
    max-width: none;
  }

  .logo-text {
    max-width: var(--header-logo-text-max);
  }

  .nav-actions {
    margin-left: 0;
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

  .nav.mobile-open {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    width: 100dvw;
    height: 100dvh;
    flex-direction: column;
    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
    backdrop-filter: blur(30px);
    padding: 84px 16px 18px 16px;
    z-index: 9998;
    animation: slideInFromLeft 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    overflow-y: auto;
    justify-content: flex-start;
    align-items: stretch;
    gap: 12px;
  }

  .nav.mobile-open .nav-link {
    width: 100%;
    max-width: none;
    padding: 16px 24px;
    margin: 5px 0;
    font-size: 1rem;
    color: #0f172a;
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid #bfdbfe;
    border-radius: 16px;
    text-decoration: none;
    text-align: center;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav.mobile-open .nav-link:hover,
  .nav.mobile-open .nav-link.active {
    background: linear-gradient(135deg, #4FA9DB, #3590C0);
    color: white;
    transform: translateY(-2px);
  }

  .nav.mobile-open .mobile-lang {
    display: flex;
    width: 100%;
    max-width: none;
    gap: 0.6rem;
    margin-top: 0.5rem;
  }

  .nav.mobile-open .mobile-lang-btn {
    flex: 1;
    min-height: 44px;
    border-radius: 12px;
    border: 1px solid #bfdbfe;
    background: rgba(255, 255, 255, 0.8);
    color: #0f172a;
    font-weight: 700;
    cursor: pointer;
  }

  .nav.mobile-open .mobile-lang-btn.active {
    background: linear-gradient(135deg, #4FA9DB, #3590C0);
    color: #fff;
    border-color: #3590C0;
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
    --header-logo-text-max: 120px;
    --header-control-size: 40px;
  }

  .container {
    overflow: visible;
  }

  .logo-text {
    max-width: none;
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
    --header-logo-text-max: 96px;
  }

  .container {
    overflow: visible;
  }

  .logo-text {
    max-width: var(--header-logo-text-max);
  }

  .nav.mobile-open {
    padding: 78px 12px 14px 12px;
  }

  .nav.mobile-open .nav-link {
    width: 100%;
    max-width: none;
    padding: 14px 18px;
    margin: 4px 0;
    font-size: 0.95rem;
  }

  .nav.mobile-open .mobile-lang {
    width: 100%;
    max-width: none;
  }
}

@media (max-width: 390px) {
  .header {
    --header-pad-x: 0.55rem;
    --header-action-gap: 0.08rem;
    --header-logo-icon-size: 18px;
    --header-logo-text-size: 0.72rem;
    --header-logo-text-max: 82px;
  }

  .container {
    overflow: visible;
  }

  .hamburger span {
    width: 15px;
    height: 2px;
  }
}

@media (max-width: 360px) {
  .header {
    --header-pad-x: 0.5rem;
    --header-logo-text-size: 0.68rem;
    --header-logo-text-max: 70px;
  }

  .container {
    overflow: visible;
  }
}

@keyframes slideInFromLeft {
  from {
    opacity: 0;
    transform: translateX(-100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
