<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <AppNavbar />
    <main id="main-content" class="site-main" tabindex="-1">
      <HomeView />
      <AboutView />
      <ProjectView />
      <ExperienceView />
      <SkillView />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ProjectView from '@/views/ProjectView.vue'
import ExperienceView from '@/views/ExperienceView.vue'
import SkillView from '@/views/SkillView.vue'
</script>

<style scoped>
.site-shell {
  display: flex;
  min-height: 100svh;
  flex-direction: column;
  background: var(--page-bg);
  color: var(--text-main);
}

.site-main {
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;
  outline: none;
}
</style>
