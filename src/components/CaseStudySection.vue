<template>
  <section :id="project.id" class="case-study page" :aria-labelledby="headingId">
    <h2 :id="headingId" class="case-study__title">{{ project.title }}</h2>

    <div class="case-study__block">
      <h3 class="case-study__label">Problem</h3>
      <p>{{ project.problem }}</p>
    </div>

    <div class="case-study__block">
      <h3 class="case-study__label">What I built</h3>
      <p v-for="(paragraph, index) in project.built" :key="index">
        {{ paragraph }}
      </p>
      <p v-if="project.aside" class="case-study__aside">{{ project.aside }}</p>
    </div>

    <div class="case-study__block">
      <h3 class="case-study__label">Outcomes</h3>
      <ul class="case-study__outcomes">
        <li v-for="(outcome, index) in project.outcomes" :key="index">
          {{ outcome }}
        </li>
      </ul>
    </div>

    <div class="case-study__block">
      <h3 class="case-study__label">Stack</h3>
      <p class="case-study__stack">{{ project.stack.join(', ') }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

const headingId = computed(() => `${props.project.id}-title`)
</script>

<style scoped>
.case-study {
  max-width: var(--content-max);
  margin-inline: auto;
  padding-block: var(--space-8);
  border-top: 1px solid var(--color-border);
}

.case-study__title {
  font-family: var(--font-display);
  font-size: var(--font-size-h2);
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: var(--space-6);
}

.case-study__block {
  margin-bottom: var(--space-6);
}

.case-study__block:last-child {
  margin-bottom: 0;
}

.case-study__label {
  font-size: var(--font-size-small);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: var(--space-3);
}

.case-study__block p {
  color: var(--color-ink);
  margin-bottom: var(--space-4);
}

.case-study__block p:last-child {
  margin-bottom: 0;
}

.case-study__block p.case-study__aside {
  color: var(--color-ink-muted);
}

.case-study__outcomes {
  list-style: disc;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  color: var(--color-ink);
}

.case-study__block p.case-study__stack {
  color: var(--color-ink-muted);
}
</style>
