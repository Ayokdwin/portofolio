<template>
  <article ref="projectsRoot" id="projects" class="page-shell">
    <section class="page-intro" aria-labelledby="projects-title">
      <div class="section-label projects-label">
        <span>03</span>
        <span>Selected work</span>
      </div>

      <div class="intro-layout">
        <h1 id="projects-title">Work built with<br /><em>purpose.</em></h1>
        <p>
          A growing collection of web development and software engineering work, shaped by curiosity, clear thinking, and attention to detail.
        </p>
      </div>
    </section>

    <section class="project-list" aria-labelledby="project-list-title">
      <div class="section-heading">
        <h2 id="project-list-title">Projects <span>{{ projects.length.toString().padStart(2, '0') }}</span></h2>
        <p>Each project is added with its verified context, technology, and links.</p>
      </div>

      <div v-if="projects.length" class="project-grid">
        <article v-for="(project, index) in projects" :key="project.title" class="project-card">
          <div class="project-number">{{ (index + 1).toString().padStart(2, '0') }}</div>
          <div class="project-content">
            <p class="project-type">{{ project.type }}</p>
            <h3>{{ project.title }}</h3>
            <p class="project-description">{{ project.description }}</p>
            <ul v-if="project.technologies?.length" class="project-stack" :aria-label="`${project.title} technology stack`">
              <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
            </ul>
          </div>
          <div v-if="project.liveUrl || project.sourceUrl" class="project-links">
            <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>
            <a v-if="project.sourceUrl" :href="project.sourceUrl" target="_blank" rel="noopener noreferrer">Source <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>

      <div v-else class="empty-state" role="status">
        <span class="empty-dot" aria-hidden="true"></span>
        <div>
          <p class="empty-eyebrow">Project collection in progress</p>
          <h3>The project list is being curated.</h3>
          <p>Add verified titles, descriptions, technology, and links in <code>src/config/projects.js</code>. Cards will appear here automatically.</p>
        </div>
      </div>
    </section>

    <section class="page-note" aria-label="Project approach">
      <span>Building next</span>
      <p>Meaningful digital solutions that are useful, considered, and ready to grow.</p>
    </section>
  </article>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { projects } from '@/config/projects'

const projectsRoot = ref(null)
let animationContext

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  animationContext = gsap.context(() => {
    gsap.from('.projects-label, .intro-layout > *, .section-heading, .project-card, .empty-state, .page-note', {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out'
    })
  }, projectsRoot.value)
})

onBeforeUnmount(() => animationContext?.revert())
</script>

<style scoped>
.project-list {
  padding: 48px 0 clamp(72px, 9vw, 108px);
  border-top: 1px solid var(--line);
}

.project-grid {
  display: grid;
  border-top: 1px solid var(--line);
}

.project-card {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr) auto;
  gap: 24px;
  padding: 32px 0;
  border-bottom: 1px solid var(--line);
}

.project-number,
.project-type,
.project-stack li {
  font-family: var(--font-mono);
}

.project-number {
  padding-top: 4px;
  color: var(--accent);
  font-size: 10px;
}

.project-type {
  margin: 0 0 9px;
  color: var(--text-subtle);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.project-content h3 {
  margin: 0;
  font-size: 27px;
  font-weight: 500;
  letter-spacing: -0.04em;
}

.project-description {
  max-width: 620px;
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.65;
}

.project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding: 0;
  margin: 20px 0 0;
  list-style: none;
}

.project-stack li {
  padding: 5px 8px;
  border: 1px solid #34342f;
  color: var(--text-muted);
  font-size: 10px;
}

.project-links {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  padding-top: 4px;
}

.project-links a {
  min-height: 30px;
  color: var(--text-muted);
  font-size: 13px;
  text-decoration: none;
  transition: color 180ms ease;
}

.project-links a:hover {
  color: var(--accent);
}

.project-links span {
  margin-left: 5px;
}

@media (max-width: 760px) {
  .project-list {
    padding-bottom: 72px;
  }
}

@media (max-width: 520px) {
  .project-card {
    grid-template-columns: 35px minmax(0, 1fr);
    gap: 12px;
  }

  .project-links {
    grid-column: 2;
    flex-direction: row;
    align-items: center;
  }
}
</style>
