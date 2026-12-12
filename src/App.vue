<template>
  <SiteNav />
  <main>
    <HeroSection />

    <CaseStudySection
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />

    <AboutContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import SiteNav from '@/components/SiteNav.vue'
import HeroSection from '@/components/HeroSection.vue'
import CaseStudySection from '@/components/CaseStudySection.vue'
import AboutContactSection from '@/components/AboutContactSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { projects } from '@/content/projects.js'
</script>
