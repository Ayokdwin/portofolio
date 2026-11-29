<template>
  <article ref="skillsRoot" id="skills" class="page-shell">
    <section class="page-intro" aria-labelledby="skills-title">
      <div class="section-label skills-label">
        <span>05</span>
        <span>Capabilities</span>
      </div>

      <div class="intro-layout">
        <h1 id="skills-title">Tools &amp; core<br /><em>foundations.</em></h1>
        <p>
          A structured overview of the technologies, database practices, and workflows applied across academic and development work.
        </p>
      </div>
    </section>

    <section class="skills-section" aria-labelledby="skill-groups-title">
      <div class="section-heading">
        <h2 id="skill-groups-title">Skill Areas <span>{{ skillGroups.length.toString().padStart(2, '0') }}</span></h2>
        <p>Managed in configuration and aligned with active projects and experience.</p>
      </div>

      <div v-if="skillGroups.length" class="skill-grid">
        <article v-for="(group, index) in skillGroups" :key="group.category" class="skill-card">
          <div class="skill-index">{{ (index + 1).toString().padStart(2, '0') }}</div>
          <div class="skill-body">
            <h3>{{ group.category }}</h3>
            <p class="skill-summary">{{ group.summary }}</p>
            <ul class="skill-tags" :aria-label="`${group.category} skills`">
              <li v-for="item in group.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </article>
      </div>

      <div v-else class="empty-state" role="status">
        <span class="empty-dot" aria-hidden="true"></span>
        <div>
          <p class="empty-eyebrow">Skills index in progress</p>
          <h3>The capabilities list is being organized.</h3>
          <p>Add verified skill categories and items in <code>src/config/skills.js</code>. Groups will appear here automatically.</p>
        </div>
      </div>
    </section>

    <section class="page-note" aria-label="Continuous improvement">
      <span>Continuous craft</span>
      <p>Choosing practical tools that keep systems clear, reliable, and maintainable.</p>
    </section>
  </article>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { skillGroups } from '@/config/skills'

const skillsRoot = ref(null)
let animationContext

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  animationContext = gsap.context(() => {
    gsap.from('.skills-label, .intro-layout > *, .section-heading, .skill-card, .empty-state, .page-note', {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out'
    })
  }, skillsRoot.value)
})

onBeforeUnmount(() => animationContext?.revert())
</script>

<style scoped>
.skills-section {
  padding: 48px 0 clamp(72px, 9vw, 108px);
  border-top: 1px solid var(--line);
}

.skill-grid {
  border-top: 1px solid var(--line);
}

.skill-card {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 24px;
  padding: 32px 0;
  border-bottom: 1px solid var(--line);
}

.skill-index,
.skill-tags li {
  font-family: var(--font-mono);
}

.skill-index {
  padding-top: 5px;
  color: var(--accent);
  font-size: 10px;
}

.skill-body h3 {
  margin: 0;
  font-size: 25px;
  font-weight: 500;
  letter-spacing: -0.04em;
}

.skill-summary {
  max-width: 600px;
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.65;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  margin: 20px 0 0;
  list-style: none;
}

.skill-tags li {
  padding: 6px 10px;
  border: 1px solid #34342f;
  color: var(--text-muted);
  font-size: 11px;
}

@media (max-width: 760px) {
  .skills-section {
    padding-bottom: 72px;
  }
}

@media (max-width: 520px) {
  .skill-card {
    grid-template-columns: 35px minmax(0, 1fr);
    gap: 12px;
  }
}
</style>
