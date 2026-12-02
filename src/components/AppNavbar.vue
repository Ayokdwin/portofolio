<template>
  <header class="site-header">
    <nav class="site-nav page-container" aria-label="Main navigation">
      <a class="wordmark" href="#home" aria-label="Ayok Dwi Nugroho, home" @click="menuOpen = false">
        AYOK<span></span>DWIN
      </a>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen"
      >
        <span :class="{ 'is-open': menuOpen }"></span>
        <span :class="{ 'is-open': menuOpen }"></span>
      </button>

      <div id="primary-navigation" class="nav-links" :class="{ 'is-open': menuOpen }">
        <a href="#home" :class="{ 'is-active': activeSection === 'home' }" :aria-current="activeSection === 'home' ? 'page' : undefined" @click="menuOpen = false">Home</a>
        <a href="#about" :class="{ 'is-active': activeSection === 'about' }" :aria-current="activeSection === 'about' ? 'page' : undefined" @click="menuOpen = false">About</a>
        <a href="#projects" :class="{ 'is-active': activeSection === 'projects' }" :aria-current="activeSection === 'projects' ? 'page' : undefined" @click="menuOpen = false">Projects</a>
        <a href="#experience" :class="{ 'is-active': activeSection === 'experience' }" :aria-current="activeSection === 'experience' ? 'page' : undefined" @click="menuOpen = false">Experience</a>
        <a href="#skills" :class="{ 'is-active': activeSection === 'skills' }" :aria-current="activeSection === 'skills' ? 'page' : undefined" @click="menuOpen = false">Skills</a>
        <a v-if="emailHref" :href="emailHref" @click="menuOpen = false">Contact</a>
        <span v-else class="nav-unavailable" aria-disabled="true" title="Contact details not configured yet">Contact</span>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { homeSocialLinks } from '@/config/home'

const menuOpen = ref(false)
const activeSection = ref('home')
const emailHref = computed(() => (homeSocialLinks.email ? `mailto:${homeSocialLinks.email}` : ''))
let sectionObserver

function handleKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (visibleSection) activeSection.value = visibleSection.target.id
    },
    { rootMargin: '-25% 0px -60%', threshold: [0, 0.1, 0.5] }
  )

  document.querySelectorAll('main > article[id]').forEach((section) => sectionObserver.observe(section))
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  sectionObserver?.disconnect()
})
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--line-soft);
  background: rgb(10 10 10 / 92%);
  backdrop-filter: blur(12px);
}

.site-nav {
  display: flex;
  min-height: var(--nav-height);
  align-items: center;
  justify-content: space-between;
  padding: 0;
}

.wordmark {
  color: var(--text-main);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-decoration: none;
}

.wordmark span {
  color: var(--accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2.5vw, 36px);
}

.nav-links a,
.nav-unavailable {
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 400;
  text-decoration: none;
  transition: color 180ms ease;
}

.nav-links a:hover,
.nav-links a.is-active {
  color: var(--text-main);
}

.nav-unavailable {
  color: #5f5f5a;
  cursor: default;
}

.menu-toggle {
  display: none;
}

@media (max-width: 760px) {
  .menu-toggle {
    display: flex;
    width: 44px;
    height: 44px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 1px solid var(--line);
    background: transparent;
    cursor: pointer;
  }

  .menu-toggle span {
    width: 17px;
    height: 1px;
    background: var(--text-main);
    transition: transform 180ms ease;
  }

  .menu-toggle span:first-child.is-open {
    transform: translateY(3.5px) rotate(45deg);
  }

  .menu-toggle span:last-child.is-open {
    transform: translateY(-3.5px) rotate(-45deg);
  }

  .nav-links {
    position: absolute;
    top: calc(var(--nav-height) - 1px);
    right: 0;
    left: 0;
    display: none;
    align-items: stretch;
    gap: 0;
    padding: 8px 20px 16px;
    border-bottom: 1px solid var(--line);
    background: var(--page-bg);
  }

  .nav-links.is-open {
    display: flex;
    flex-direction: column;
  }

  .nav-links a,
  .nav-unavailable {
    display: flex;
    min-height: 44px;
    align-items: center;
  }

  .nav-links a.is-active {
    color: var(--text-main);
  }
}
</style>
