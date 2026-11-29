<template>
  <article ref="homeRoot" id="home" class="home-page">
    <div class="hero-shell page-container">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow hero-intro">
            <span class="status-dot" aria-hidden="true"></span>
            Information Systems student · Open to opportunities
          </p>

          <h1 id="hero-title" class="hero-title">
            <span class="headline-line">Building Digital</span>
            <span class="headline-line">Experiences Through</span>
            <span class="headline-line headline-accent">Code<span class="headline-period">.</span></span>
          </h1>

          <div class="identity-block">
            <p class="person-name">Ayok Dwi Nugroho</p>
            <p class="person-role">Fullstack Developer <span aria-hidden="true">/</span> Information Systems Student</p>
          </div>

          <p class="hero-description">
            I'm an Information Systems student passionate about web development, software engineering, and creating meaningful digital solutions.
          </p>

          <div class="hero-actions">
            <RouterLink class="button button-primary" to="/project">
              View Projects <span aria-hidden="true">↗</span>
            </RouterLink>
            <a
              v-if="emailHref"
              class="button button-secondary"
              :href="emailHref"
            >Contact Me <span aria-hidden="true">↗</span></a>
            <button
              v-else
              class="button button-secondary"
              type="button"
              disabled
              title="Add a verified email address in src/config/home.js"
            >Contact Me</button>
          </div>
        </div>

        <aside class="hero-aside" aria-label="Location and social links">
          <div class="location-block">
            <span class="aside-label">Based in</span>
            <span class="location-value">Bantul, Yogyakarta<br />Indonesia</span>
          </div>

          <div class="social-block">
            <span class="aside-label">Elsewhere</span>
            <a v-if="socialLinks.github" :href="socialLinks.github" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <span v-else class="social-placeholder">GitHub <small>add URL in config</small></span>
            <a v-if="socialLinks.linkedin" :href="socialLinks.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <span v-else class="social-placeholder">LinkedIn <small>add URL in config</small></span>
            <a v-if="emailHref" :href="emailHref">Email <span aria-hidden="true">↗</span></a>
            <span v-else class="social-placeholder">Email <small>add address in config</small></span>
          </div>
        </aside>
      </section>
    </div>
  </article>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { homeSocialLinks } from '@/config/home'

const homeRoot = ref(null)
const socialLinks = homeSocialLinks
const emailHref = computed(() => (socialLinks.email ? `mailto:${socialLinks.email}` : ''))
let animationContext

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  animationContext = gsap.context(() => {
    gsap.from('.hero-intro, .identity-block, .hero-description, .hero-actions, .hero-aside', {
      opacity: 0,
      y: 14,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out'
    })
    gsap.from('.headline-line', {
      opacity: 0,
      yPercent: 70,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.12
    })
  }, homeRoot.value)
})

onBeforeUnmount(() => animationContext?.revert())
</script>

<style scoped>
.home-page {
  display: flex;
  flex: 1 0 auto;
  overflow: clip;
}

.hero-shell {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 190px;
  align-items: end;
  gap: 56px;
  padding: clamp(56px, 8vw, 96px) 0;
}

.hero-copy {
  max-width: 850px;
}

.eyebrow,
.aside-label {
  font-family: var(--font-mono);
  text-transform: uppercase;
}

.hero-intro {
  display: flex;
  align-items: center;
  gap: 11px;
  margin: 0 0 30px;
  color: var(--text-muted);
  font-size: 11px;
  letter-spacing: 0.08em;
}

.status-dot {
  width: 7px;
  height: 7px;
  flex: 0 0 7px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px rgb(163 230 53 / 35%);
}

.hero-title {
  margin: 0;
  font-size: clamp(56px, 7.2vw, 104px);
  font-weight: 600;
  letter-spacing: -0.07em;
  line-height: 0.99;
}

.headline-line {
  display: block;
  overflow: hidden;
}

.headline-accent,
.headline-period {
  color: var(--accent);
}

.identity-block {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px 20px;
  margin-top: 32px;
}

.person-name {
  margin: 0;
  color: var(--text-main);
  font-size: 16px;
  font-weight: 600;
}

.person-role {
  margin: 0;
  color: var(--text-muted);
  font-size: 14px;
}

.person-role span {
  padding: 0 5px;
  color: var(--accent);
}

.hero-description {
  max-width: 520px;
  margin: 18px 0 0;
  color: var(--text-muted);
  font-size: 16px;
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.button {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 0 19px;
  border: 1px solid transparent;
  border-radius: 2px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button-primary {
  background: var(--accent);
  color: #10110c;
}

.button-primary:hover {
  background: var(--accent-hover);
  color: #10110c;
}

.button-secondary {
  border-color: #41413c;
  background: transparent;
  color: var(--text-main);
}

.button-secondary:hover:not(:disabled) {
  border-color: var(--text-muted);
  color: var(--text-main);
}

.button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.hero-aside {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-bottom: 8px;
}

.location-block,
.social-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 11px;
}

.aside-label {
  color: var(--text-subtle);
  font-size: 10px;
  letter-spacing: 0.13em;
}

.location-value,
.social-block a,
.social-placeholder {
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.65;
  text-decoration: none;
}

.social-block a {
  transition: color 180ms ease;
}

.social-block a:hover {
  color: var(--accent);
}

.social-block a span {
  margin-left: 5px;
  color: var(--accent);
}

.social-placeholder {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
}

.social-placeholder small {
  color: var(--text-subtle);
  font-size: 10px;
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 42px;
    padding: 56px 0;
  }

  .hero-title {
    font-size: clamp(48px, 11vw, 80px);
  }

  .hero-aside {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    padding: 24px 0 0;
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 420px) {
  .hero-title {
    font-size: clamp(42px, 10.8vw, 52px);
  }

  .hero-intro {
    font-size: 9px;
    letter-spacing: 0.04em;
  }

  .hero-description {
    font-size: 15px;
  }
}
</style>
