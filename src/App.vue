<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <AppNavbar />
    <main id="main-content" class="site-main" tabindex="-1">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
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
