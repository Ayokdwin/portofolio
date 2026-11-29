<template>
  <footer class="site-footer">
    <div class="footer-inner page-container">
      <p class="footer-meta">PORTFOLIO · {{ currentYear }} · AYOK DWI NUGROHO</p>

      <p class="footer-tagline">DESIGNING WITH INTENTION, BUILDING WITH CODE</p>

      <nav class="footer-links" aria-label="Social links">
        <a
          v-if="socialLinks.github"
          :href="socialLinks.github"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub</a>
        <a
          v-if="socialLinks.linkedin"
          :href="socialLinks.linkedin"
          target="_blank"
          rel="noopener noreferrer"
        >LinkedIn</a>
        <a v-if="emailHref" :href="emailHref">Email</a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { homeSocialLinks } from '@/config/home'

const currentYear = new Date().getFullYear()
const socialLinks = homeSocialLinks
const emailHref = computed(() => (socialLinks.email ? `mailto:${socialLinks.email}` : ''))
</script>

<style scoped>
.site-footer {
  margin-top: auto;
  border-top: 1px solid var(--line);
  background: var(--page-bg);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  padding: 20px 0 24px;
  color: var(--text-subtle);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.footer-meta,
.footer-tagline {
  margin: 0;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 18px;
}

.footer-links a {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 180ms ease;
}

.footer-links a:hover {
  color: var(--accent);
}

@media (max-width: 760px) {
  .footer-tagline {
    display: none;
  }
}

@media (max-width: 480px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
