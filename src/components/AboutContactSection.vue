<template>
  <section id="about" class="about page" aria-labelledby="about-title">
    <h2 id="about-title" class="about__title">About</h2>

    <div class="about__copy">
      <p v-for="(paragraph, index) in about.paragraphs" :key="index">
        {{ paragraph }}
      </p>
    </div>

    <div class="about__contact">
      <p class="about__blurb">{{ about.contactBlurb }}</p>
      <ul class="about__links">
        <li>
          <a class="about__link" :href="links.email">Email</a>
        </li>
        <li>
          <a
            class="about__link"
            :href="links.linkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >LinkedIn</a>
        </li>
        <li>
          <a
            class="about__link"
            :href="links.github"
            target="_blank"
            rel="noopener noreferrer"
          >GitHub</a>
        </li>
        <li>
          <a
            class="about__link about__link--resume"
            :href="links.resumePath"
            target="_blank"
            rel="noopener noreferrer"
          >Resume</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { about, links } from '@/content/about.js'
</script>

<style scoped>
.about {
  max-width: var(--content-max);
  margin-inline: auto;
  padding-block: var(--space-8);
  border-top: 1px solid var(--color-border);
}

.about__title {
  font-family: var(--font-display);
  font-size: var(--font-size-h2);
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: var(--space-6);
}

.about__copy p {
  margin-bottom: var(--space-4);
  color: var(--color-ink);
}

.about__copy p:last-child {
  margin-bottom: 0;
}

.about__contact {
  margin-top: var(--space-7);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.about__blurb {
  color: var(--color-ink-muted);
}

.about__links {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  align-items: baseline;
}

.about__link {
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  padding-block: var(--space-1);
}

.about__link:hover,
.about__link:focus-visible {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
}

.about__link:visited {
  color: var(--color-ink-muted);
}

.about__link:visited:hover,
.about__link:visited:focus-visible {
  color: var(--color-accent);
}

.about__link--resume {
  color: var(--color-accent);
}

@media (min-width: 768px) {
  .about__contact {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-6);
  }
}
</style>
