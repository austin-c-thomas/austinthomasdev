<template>
  <section
    id="contact"
    ref="target"
    class="contact page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="contact-title"
  >
    <div class="contact__panel">
      <p class="contact__index">04 · Contact</p>
      <h2 id="contact-title" class="contact__title">{{ contact.title }}</h2>
      <p class="contact__blurb">{{ contact.blurb }}</p>

      <ul class="contact__links">
        <li>
          <a class="contact__link contact__link--primary" :href="links.email">Email me</a>
        </li>
        <li>
          <a
            class="contact__link"
            :href="links.linkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >LinkedIn</a>
        </li>
        <li>
          <a
            class="contact__link"
            :href="links.github"
            target="_blank"
            rel="noopener noreferrer"
          >GitHub</a>
        </li>
        <li>
          <a
            class="contact__link"
            :href="links.resume"
            target="_blank"
            rel="noopener noreferrer"
          >Resume</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { useInView } from '@/composables/useInView.js'
import { contact, links } from '@/content/site.js'

const { target, isInView } = useInView()
</script>

<style scoped>
.contact {
  padding-block: var(--space-8) var(--space-9);
}

.contact__panel {
  position: relative;
  overflow: hidden;
  padding: clamp(2rem, 5vw, 3.25rem);
  border-radius: 22px;
  background: var(--hero-atmosphere);
  color: var(--color-hero-ink);
}

.contact__panel::before {
  content: '';
  position: absolute;
  width: 32rem;
  height: 32rem;
  right: -10rem;
  top: -14rem;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(20, 184, 166, 0.2), transparent 65%);
  pointer-events: none;
}

.contact__index {
  position: relative;
  font-family: var(--font-mono);
  font-size: var(--font-size-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent-bright);
  margin-bottom: 0.75rem;
}

.contact__title {
  position: relative;
  font-size: clamp(2rem, 4.5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 1.05;
  margin-bottom: 0.75rem;
}

.contact__blurb {
  position: relative;
  color: var(--color-hero-muted);
  font-size: var(--font-size-lead);
  max-width: 34rem;
  margin-bottom: 1.75rem;
}

.contact__links {
  position: relative;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.contact__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-min);
  padding: 0 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
}

.contact__link:hover {
  border-color: rgba(255, 255, 255, 0.45);
  color: #fff;
}

.contact__link:focus-visible {
  box-shadow: var(--focus-ring);
}

.contact__link--primary {
  background: #fff;
  border-color: #fff;
  color: var(--color-dark);
}

.contact__link--primary:hover {
  background: #e8eef5;
  border-color: #e8eef5;
  color: var(--color-dark);
}
</style>
