<template>
  <header class="section-header">
    <p class="section-header__index">{{ index }}</p>
    <h2 :id="headingId" class="section-header__title">{{ title }}</h2>
  </header>
</template>

<script setup>
defineProps({
  index: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  headingId: {
    type: String,
    required: true,
  },
})
</script>

<style scoped>
.section-header {
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  margin-bottom: var(--space-6);
}

.section-header__index {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-accent);
}

.section-header__title {
  font-family: var(--font-display);
  font-size: var(--font-size-h2);
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--color-ink);
}
</style>
