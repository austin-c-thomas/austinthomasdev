<template>
  <section id="hero" class="hero page" aria-labelledby="hero-name">
    <p class="hero__role">{{ roleLabel }}</p>
    <h1 id="hero-name" class="hero__name">{{ name }}</h1>
    <p class="hero__headline">{{ hero.headline }}</p>
    <p class="hero__support">{{ hero.support }}</p>

    <div class="hero__ctas">
      <a
        class="hero__cta hero__cta--primary"
        :href="hero.primaryCta.href"
        :target="hero.primaryCta.external ? '_blank' : undefined"
        :rel="hero.primaryCta.external ? 'noopener noreferrer' : undefined"
      >
        {{ hero.primaryCta.label }}
      </a>

      <a
        v-for="cta in hero.secondaryCtas"
        :key="cta.label"
        class="hero__cta hero__cta--secondary"
        :href="cta.href"
        :target="cta.external ? '_blank' : undefined"
        :rel="cta.external ? 'noopener noreferrer' : undefined"
      >
        {{ cta.label }}
      </a>
    </div>
  </section>
</template>

<script setup>
import { hero, name, roleLabel } from '@/content/site.js'
</script>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100vh - var(--nav-height));
  padding-block: var(--space-8);
  max-width: var(--content-max);
  margin-inline: auto;
}

.hero__role {
  font-size: var(--font-size-small);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: var(--space-4);
}

.hero__name {
  font-family: var(--font-display);
  font-size: var(--font-size-display);
  font-weight: 500;
  line-height: var(--line-height-display);
  letter-spacing: -0.03em;
  color: var(--color-ink);
  margin-bottom: var(--space-5);
}

.hero__headline {
  font-family: var(--font-display);
  font-size: var(--font-size-lead);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: var(--color-ink);
  margin-bottom: var(--space-4);
  max-width: 36rem;
}

.hero__support {
  color: var(--color-ink-muted);
  max-width: 36rem;
  margin-bottom: var(--space-7);
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: var(--space-2) var(--space-5);
  font-size: var(--font-size-body);
  font-weight: 600;
  text-decoration: none;
}

.hero__cta--primary {
  background: var(--color-accent);
  color: var(--color-paper);
  border: 1px solid var(--color-accent);
}

.hero__cta--primary:hover {
  background: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
  color: var(--color-paper);
}

.hero__cta--secondary {
  background: transparent;
  color: var(--color-ink);
  border: 1px solid var(--color-border);
}

.hero__cta--secondary:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}
</style>
