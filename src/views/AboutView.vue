<template>
  <article ref="aboutRoot" id="about" class="page-shell">
    <section class="page-intro" aria-labelledby="about-title">
      <div class="section-label about-label">
        <span>01</span>
        <span>About me</span>
      </div>

      <div class="intro-grid">
        <div class="intro-copy">
          <h1 id="about-title" class="about-title">
            <span>Curious by nature.</span>
            <span>Intentional by <em>practice.</em></span>
          </h1>

          <div class="intro-text">
            <p>
              I'm Ayok Dwi Nugroho, an Information Systems student and aspiring fullstack developer based in Bantul, Yogyakarta.
            </p>
            <p>
              I enjoy turning ideas into thoughtful digital experiences through web development and software engineering. For me, good work starts with understanding the problem before writing a single line of code.
            </p>
          </div>
        </div>

        <aside class="about-meta" aria-label="Personal details">
          <div>
            <span class="meta-label">Currently</span>
            <span class="meta-value">Learning, building,<br />and refining.</span>
          </div>
          <div>
            <span class="meta-label">Based in</span>
            <span class="meta-value">Bantul, Yogyakarta<br />Indonesia</span>
          </div>
          <div>
            <span class="meta-label">Primary focus</span>
            <span class="meta-value">Web development<br />&amp; software engineering</span>
          </div>
        </aside>
      </div>
    </section>

    <section class="approach-section" aria-labelledby="approach-title">
      <div class="section-label">
        <span>02</span>
        <span>How I work</span>
      </div>

      <div class="approach-content">
        <h2 id="approach-title">The details matter,<br />because people do.</h2>

        <div class="principles">
          <article class="principle">
            <span class="principle-number">01</span>
            <div>
              <h3>Start with clarity</h3>
              <p>I look for the real problem first, then choose the simplest path to a useful solution.</p>
            </div>
          </article>
          <article class="principle">
            <span class="principle-number">02</span>
            <div>
              <h3>Build with care</h3>
              <p>I value clean interfaces, maintainable code, and the small decisions that make a product easier to use.</p>
            </div>
          </article>
          <article class="principle">
            <span class="principle-number">03</span>
            <div>
              <h3>Keep learning</h3>
              <p>Every project is an opportunity to improve my craft and create something more considered than before.</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="about-cta" aria-labelledby="next-title">
      <div>
        <p class="cta-label">Selected work</p>
        <h2 id="next-title">See what I'm building.</h2>
      </div>
      <RouterLink class="project-link" to="/project">
        View projects <span aria-hidden="true">↗</span>
      </RouterLink>
    </section>
  </article>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const aboutRoot = ref(null)
let animationContext

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  animationContext = gsap.context(() => {
    gsap.from('.about-label, .about-title span, .intro-text, .about-meta', {
      opacity: 0,
      y: 18,
      duration: 0.65,
      stagger: 0.09,
      ease: 'power2.out'
    })
    gsap.from('.approach-section, .about-cta', {
      opacity: 0,
      y: 20,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power2.out',
      delay: 0.2
    })
  }, aboutRoot.value)
})

onBeforeUnmount(() => animationContext?.revert())
</script>

<style scoped>
.intro-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 228px;
  gap: clamp(44px, 7vw, 120px);
  align-items: end;
}

.about-title {
  max-width: 940px;
  margin: 0;
  font-size: clamp(50px, 6.8vw, 98px);
  font-weight: 600;
  letter-spacing: -0.07em;
  line-height: 0.98;
}

.about-title span {
  display: block;
}

.about-title em {
  color: var(--accent);
  font-style: normal;
}

.intro-text {
  max-width: 620px;
  margin-top: 40px;
  color: var(--text-muted);
  font-size: 17px;
  line-height: 1.72;
}

.intro-text p {
  margin: 0;
}

.intro-text p + p {
  margin-top: 18px;
}

.about-meta {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-bottom: 5px;
}

.about-meta div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.meta-label,
.cta-label {
  color: var(--text-subtle);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.meta-value {
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.6;
}

.approach-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.74fr);
  gap: clamp(44px, 7vw, 120px);
  padding: clamp(68px, 8vw, 96px) 0 clamp(76px, 9vw, 108px);
  border-top: 1px solid var(--line);
}

.approach-section .section-label {
  margin: 6px 0 0;
}

.approach-content h2 {
  margin: 0;
  color: var(--text-main);
  font-size: clamp(32px, 4vw, 54px);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 1.06;
}

.principles {
  margin-top: 52px;
  border-top: 1px solid var(--line);
}

.principle {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 17px;
  padding: 25px 0 27px;
  border-bottom: 1px solid var(--line);
}

.principle-number {
  padding-top: 3px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 10px;
}

.principle h3 {
  margin: 0;
  color: var(--text-main);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.principle p {
  max-width: 520px;
  margin: 9px 0 0;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.65;
}

.about-cta {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 30px;
  padding: 56px 0 64px;
  border-top: 1px solid var(--line);
}

.cta-label {
  margin: 0 0 14px;
}

.about-cta h2 {
  margin: 0;
  font-size: clamp(30px, 4vw, 50px);
  font-weight: 500;
  letter-spacing: -0.055em;
}

.project-link {
  display: inline-flex;
  min-height: 48px;
  flex: 0 0 auto;
  align-items: center;
  gap: 20px;
  padding: 0 19px;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;
}

.project-link:hover {
  background: var(--accent);
  color: #10110c;
  transform: translateY(-2px);
}

@media (max-width: 760px) {
  .intro-grid,
  .approach-section {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .about-title {
    font-size: clamp(46px, 10.4vw, 76px);
  }

  .intro-text {
    margin-top: 28px;
    font-size: 16px;
  }

  .about-meta {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    padding-top: 24px;
    border-top: 1px solid var(--line);
  }

  .approach-section {
    padding: 60px 0 72px;
  }

  .about-cta {
    padding: 44px 0 52px;
  }
}

@media (max-width: 520px) {
  .about-title {
    font-size: clamp(40px, 11vw, 54px);
  }

  .about-meta {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .about-meta div {
    gap: 4px;
  }

  .approach-content h2 {
    font-size: 32px;
  }

  .principles {
    margin-top: 36px;
  }

  .principle {
    grid-template-columns: 35px 1fr;
    gap: 11px;
  }

  .about-cta {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
