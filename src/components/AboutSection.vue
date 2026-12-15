<template>
  <section
    id="about"
    ref="target"
    class="about page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="about-title"
  >
    <SectionHeader index="04" title="About me" heading-id="about-title" />

    <div class="about__layout">
      <aside class="about__profile">
        <figure class="about__photo">
          <img
            :src="profilePhoto"
            :alt="about.photoAlt"
            width="556"
            height="640"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <dl class="about__facts">
          <div v-for="fact in about.facts" :key="fact.label" class="about__fact">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
      </aside>

      <div class="about__main">
        <div class="about__copy">
          <p v-for="(paragraph, index) in about.paragraphs" :key="index">
            {{ paragraph }}
          </p>
        </div>

        <div class="about__stack">
          <p class="about__stack-label">{{ about.stackLabel }}</p>
          <dl class="about__stack-groups">
            <div v-for="group in about.stack" :key="group.group" class="about__stack-group">
              <dt>{{ group.group }}</dt>
              <dd>
                <ul>
                  <li v-for="item in group.items" :key="item">{{ item }}</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from '@/components/SectionHeader.vue'
import { useInView } from '@/composables/useInView.js'
import { about } from '@/content/about.js'
import profilePhoto from '@/assets/profile-photo.jpg'

const { target, isInView } = useInView()
</script>

<style scoped>
.about {
  padding-block: var(--space-8);
}

.about__layout {
  display: grid;
  grid-template-columns: minmax(14rem, 18rem) minmax(0, 1fr);
  gap: var(--space-7);
  align-items: start;
}

.about__profile {
  position: sticky;
  top: calc(var(--nav-height) + 1.5rem);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-panel);
  overflow: hidden;
}

.about__photo {
  margin: 0;
  background: var(--color-dark);
}

.about__photo img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 556 / 640;
  object-fit: cover;
}

.about__facts {
  display: grid;
  padding: 0.4rem 1.2rem;
}

.about__fact {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.7rem;
  font-size: 0.88rem;
}

.about__fact + .about__fact {
  border-top: 1px solid var(--color-border);
}

.about__fact dt {
  color: var(--color-ink-muted);
}

.about__fact dd {
  color: var(--color-ink);
  font-weight: 700;
  text-align: right;
}

.about__copy p {
  color: var(--color-ink-soft);
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: var(--space-5);
  max-width: 40rem;
}

.about__copy p:first-child {
  color: var(--color-ink);
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: -0.01em;
}

.about__stack {
  margin-top: var(--space-7);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border-strong);
}

.about__stack-label {
  font-family: var(--font-mono);
  font-size: var(--font-size-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  margin-bottom: 1rem;
}

.about__stack-groups {
  display: grid;
  gap: 0.85rem;
}

.about__stack-group {
  display: grid;
  grid-template-columns: 8.5rem minmax(0, 1fr);
  align-items: baseline;
  gap: 0.5rem 1rem;
}

.about__stack-group dt {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--color-ink);
}

.about__stack-group ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.about__stack-group li {
  padding: 0.25rem 0.65rem;
  border-radius: 8px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-ink-soft);
}

@media (max-width: 767px) {
  .about__layout {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }

  .about__profile {
    position: static;
    display: grid;
    grid-template-columns: 8rem minmax(0, 1fr);
    align-items: center;
  }

  .about__photo {
    height: 100%;
  }

  .about__photo img {
    height: 100%;
    aspect-ratio: auto;
  }

  .about__facts {
    padding: 0.2rem 1rem;
  }

  .about__fact {
    flex-direction: column;
    gap: 0.1rem;
    padding-block: 0.5rem;
  }

  .about__fact dd {
    text-align: left;
  }

  .about__stack-group {
    grid-template-columns: 1fr;
  }
}
</style>
