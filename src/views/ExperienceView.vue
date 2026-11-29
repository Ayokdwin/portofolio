<template>
  <article ref="experienceRoot" id="experience" class="page-shell">
    <section class="page-intro" aria-labelledby="experience-title">
      <div class="section-label experience-label">
        <span>04</span>
        <span>Experience</span>
      </div>

      <div class="intro-layout">
        <h1 id="experience-title">Learning by<br /><em>building.</em></h1>
        <p>Every chapter adds perspective. This is where academic, professional, and collaborative work comes together over time.</p>
      </div>
    </section>

    <section class="current-chapter" aria-labelledby="current-title">
      <div class="section-label">
        <span>Now</span>
        <span>Current chapter</span>
      </div>

      <div class="current-layout">
        <div class="timeline-marker" aria-hidden="true"><span></span></div>
        <div>
          <p class="current-period">Present</p>
          <h2 id="current-title">Information Systems Student</h2>
          <p class="current-place">Bantul, Yogyakarta · Indonesia</p>
          <p class="current-description">
            Studying Information Systems at Universitas Teknologi Digital Indonesia while developing skills in web development, database management, and software engineering.
          </p>
        </div>
        <p class="current-focus">
          Current focus<br />
          <strong>Meaningful digital solutions</strong>
        </p>
      </div>
    </section>

    <section class="timeline-section" aria-labelledby="timeline-title">
      <div class="section-heading">
        <h2 id="timeline-title">Timeline <span>{{ experienceEntries.length.toString().padStart(2, '0') }}</span></h2>
        <p>Verified milestones will be added as the journey grows.</p>
      </div>

      <ol v-if="experienceEntries.length" class="experience-list">
        <li v-for="entry in experienceEntries" :key="`${entry.period}-${entry.title}`" class="experience-item">
          <p class="entry-period">{{ entry.period }}</p>
          <div class="entry-marker" aria-hidden="true"></div>
          <div class="entry-content">
            <p class="entry-organization">{{ entry.organization }}</p>
            <h3>{{ entry.title }}</h3>
            <p>{{ entry.description }}</p>
            <span>{{ entry.focus }}</span>
          </div>
        </li>
      </ol>

      <div v-else class="empty-state" role="status">
        <span class="empty-dot" aria-hidden="true"></span>
        <div>
          <p class="empty-eyebrow">Timeline in progress</p>
          <h3>The next milestone is still being written.</h3>
          <p>Add verified experience details in <code>src/config/experience.js</code>. Timeline entries will appear here automatically.</p>
        </div>
      </div>
    </section>

    <section class="page-note" aria-label="Approach to growth">
      <span>Growing with intent</span>
      <p>Taking on each challenge as a chance to learn deeply and contribute thoughtfully.</p>
    </section>
  </article>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { experienceEntries } from '@/config/experience'

const experienceRoot = ref(null)
let animationContext

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  animationContext = gsap.context(() => {
    gsap.from('.experience-label, .intro-layout > *, .current-chapter, .timeline-section, .page-note', {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.09,
      ease: 'power2.out'
    })
  }, experienceRoot.value)
})

onBeforeUnmount(() => animationContext?.revert())
</script>

<style scoped>
.current-chapter {
  padding: 48px 0 68px;
  border-top: 1px solid var(--line);
}

.current-layout {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr) 190px;
  gap: 24px;
  align-items: start;
}

.timeline-marker {
  display: flex;
  justify-content: center;
  min-height: 150px;
  border-right: 1px solid var(--line);
}

.timeline-marker span,
.entry-marker {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px rgb(163 230 53 / 32%);
}

.timeline-marker span {
  margin-top: 5px;
  transform: translateX(4px);
}

.current-period,
.entry-period {
  margin: 0 0 9px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.current-layout h2 {
  margin: 0;
  font-size: clamp(28px, 3.3vw, 42px);
  font-weight: 500;
  letter-spacing: -0.045em;
}

.current-place {
  margin: 8px 0 0;
  color: var(--text-muted);
  font-size: 14px;
}

.current-description {
  max-width: 590px;
  margin: 20px 0 0;
  color: var(--text-muted);
  font-size: 16px;
  line-height: 1.7;
}

.current-focus {
  margin: 4px 0 0;
  color: var(--text-subtle);
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1.7;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.current-focus strong {
  color: var(--text-muted);
  font-weight: 400;
}

.timeline-section {
  padding: 48px 0 clamp(72px, 9vw, 108px);
  border-top: 1px solid var(--line);
}

.experience-list {
  padding: 0;
  margin: 0;
  list-style: none;
  border-top: 1px solid var(--line);
}

.experience-item {
  display: grid;
  grid-template-columns: 150px 32px minmax(0, 1fr);
  gap: 24px;
  padding: 31px 0;
  border-bottom: 1px solid var(--line);
}

.entry-period {
  padding-top: 4px;
  color: var(--text-subtle);
}

.entry-marker {
  margin-top: 7px;
}

.entry-organization {
  margin: 0 0 8px;
  color: var(--text-subtle);
  font-size: 13px;
}

.entry-content h3 {
  margin: 0;
  font-size: 25px;
  font-weight: 500;
  letter-spacing: -0.04em;
}

.entry-content > p:not(.entry-organization) {
  max-width: 600px;
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.65;
}

.entry-content > span {
  display: block;
  margin-top: 16px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 10px;
}

@media (max-width: 760px) {
  .current-layout {
    grid-template-columns: 35px minmax(0, 1fr);
    gap: 12px;
  }

  .timeline-marker {
    min-height: 174px;
  }

  .current-focus {
    grid-column: 2;
    margin-top: 4px;
  }

  .timeline-section {
    padding-bottom: 72px;
  }
}

@media (max-width: 520px) {
  .experience-item {
    grid-template-columns: 86px 24px minmax(0, 1fr);
    gap: 10px;
  }
}
</style>
