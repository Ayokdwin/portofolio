<template>
  <header class="site-header">
    <nav class="site-nav page-container" aria-label="Main navigation">
      <RouterLink class="wordmark" to="/" aria-label="Ayok Dwi Nugroho, home" @click="menuOpen = false">
        AYOK<span>.</span>DWIN
      </RouterLink>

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
        <RouterLink to="/" @click="menuOpen = false">Home</RouterLink>
        <RouterLink to="/about" @click="menuOpen = false">About</RouterLink>
        <RouterLink to="/project" @click="menuOpen = false">Projects</RouterLink>
        <RouterLink to="/experience" @click="menuOpen = false">Experience</RouterLink>
        <RouterLink to="/skill" @click="menuOpen = false">Skills</RouterLink>
        <a v-if="emailHref" :href="emailHref" @click="menuOpen = false">Contact</a>
        <span v-else class="nav-unavailable" aria-disabled="true" title="Contact details not configured yet">Contact</span>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { homeSocialLinks } from '@/config/home'

const route = useRoute()
const menuOpen = ref(false)
const emailHref = computed(() => (homeSocialLinks.email ? `mailto:${homeSocialLinks.email}` : ''))

function handleKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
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
.nav-links a.router-link-exact-active {
  color: var(--text-main);
}

.nav-links a.router-link-exact-active {
  position: relative;
}

.nav-links a.router-link-exact-active::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: -6px;
  left: 0;
  height: 1px;
  background: var(--accent);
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

  .nav-links a.router-link-exact-active::after {
    display: none;
  }

  .nav-links a.router-link-exact-active {
    color: var(--accent);
  }
}
</style>
