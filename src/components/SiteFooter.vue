<template>
  <footer class="site-footer">
    <div class="site-footer__inner page">
      <p class="site-footer__copy">
        © {{ year }} Austin Thomas
      </p>
      <a
        class="site-footer__repo"
        :href="links.siteRepo"
        target="_blank"
        rel="noopener noreferrer"
      >
        Site source
      </a>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { links } from '@/content/about.js'

const year = computed(() => new Date().getFullYear())
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--color-border);
  padding-block: var(--space-5);
  background: var(--color-paper);
}

.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
  max-width: var(--page-max);
  margin-inline: auto;
}

.site-footer__copy {
  font-size: var(--font-size-small);
  color: var(--color-ink-muted);
  font-weight: 500;
}

.site-footer__repo {
  font-size: var(--font-size-small);
  font-weight: 700;
  color: var(--color-ink-muted);
  text-decoration: none;
  border-bottom: 1px solid transparent;
}

.site-footer__repo:hover,
.site-footer__repo:focus-visible {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.site-footer__repo:visited {
  color: var(--color-ink-muted);
}

.site-footer__repo:visited:hover,
.site-footer__repo:visited:focus-visible {
  color: var(--color-accent);
}
</style>
