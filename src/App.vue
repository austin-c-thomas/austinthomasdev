<template>
  <SiteNav />
  <main>
    <HeroSection />

    <CaseStudySection
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />

    <section
      id="about"
      class="section-placeholder page"
      aria-label="About"
    >
      <h2>About</h2>
    </section>
  </main>
</template>

<script setup>
import SiteNav from '@/components/SiteNav.vue'
import HeroSection from '@/components/HeroSection.vue'
import CaseStudySection from '@/components/CaseStudySection.vue'
import { projects } from '@/content/projects.js'
</script>
