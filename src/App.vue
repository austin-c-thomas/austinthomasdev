<template>
  <SiteNav />

  <div class="hero-band">
    <HeroSection />
  </div>

  <main class="site-main">
    <ExperienceSection />
    <ProjectsSection />
    <AboutSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import SiteNav from '@/components/SiteNav.vue'
import HeroSection from '@/components/HeroSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<style scoped>
.hero-band {
  color: var(--color-hero-ink);
  background: var(--hero-atmosphere);
}
</style>
