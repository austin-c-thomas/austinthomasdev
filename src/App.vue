<template>
  <SiteNav />
  <main>
    <HeroSection />

    <section
      v-for="section in contentSections"
      :id="section.id"
      :key="section.id"
      class="section-placeholder page"
      :aria-label="section.navLabel"
    >
      <h2>{{ section.navLabel }}</h2>
    </section>
  </main>
</template>

<script setup>
import SiteNav from '@/components/SiteNav.vue'
import HeroSection from '@/components/HeroSection.vue'
import { navSections } from '@/content/nav.js'

const contentSections = navSections.filter((section) => section.id !== 'hero')
</script>
