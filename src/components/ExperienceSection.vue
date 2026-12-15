<template>
  <section
    id="experience"
    ref="target"
    class="experience page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="experience-title"
  >
    <SectionHeader index="01" title="Experience" heading-id="experience-title" />

    <div class="timeline-card">
      <ol class="roles">
        <li
          v-for="role in experience"
          :key="`${role.title}-${role.from}`"
          class="role"
          :class="{ 'is-current': role.to === 'Present' }"
        >
          <span class="role__dot" aria-hidden="true"></span>

          <header class="role__head">
            <h3 class="role__title">
              {{ role.title }}
              <template v-if="role.company">
                <span class="role__at">·</span>
                <a
                  class="role__company"
                  :href="role.companyLink"
                  target="_blank"
                  rel="noopener noreferrer"
                >{{ role.company }}</a>
              </template>
            </h3>
            <p class="role__dates">{{ role.from }} – {{ role.to }}</p>
          </header>

          <p class="role__summary">{{ role.summary }}</p>

          <div v-if="role.projects.length" class="role__projects">
            <p class="role__projects-label">Related projects</p>
            <div class="role__project-list">
              <a
                v-for="id in role.projects"
                :key="id"
                class="role__project"
                href="#projects"
                @click="openProject(id)"
              >{{ projectTitle(id) }}</a>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from '@/components/SectionHeader.vue'
import { useInView } from '@/composables/useInView.js'
import { useSelectedProject } from '@/composables/useSelectedProject.js'
import { experience } from '@/content/experience.js'
import { projects } from '@/content/projects.js'

const { target, isInView } = useInView()
const { selectProject } = useSelectedProject()

const projectTitle = (id) => projects.find((project) => project.id === id)?.title ?? id

// Move focus with the scroll so keyboard users land on the project they picked.
// Phones show the project picker instead of the tab list. Deferred because the
// #projects navigation that follows the click resets focus.
const openProject = (id) => {
  selectProject(id)
  setTimeout(() => {
    const tab = document.getElementById(`tab-${id}`)
    const targetEl = tab?.offsetParent ? tab : document.querySelector('#projects select')
    targetEl?.focus({ preventScroll: true })
  })
}
</script>

<style scoped>
.experience {
  padding-block: var(--space-9) var(--space-8);
}

.timeline-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-panel);
}

.roles {
  --dot-left: -1.95rem;
  --spine-x: calc(var(--dot-left) + 0.4rem - 1px);

  list-style: none;
  padding: 1.6rem 1.6rem 1.6rem 3.1rem;
}

.role {
  position: relative;
}

.role + .role {
  margin-top: var(--space-6);
  padding-top: var(--space-6);
}

/* Spine below this dot through the gap to the next role. */
.role:not(:last-child)::before {
  content: '';
  position: absolute;
  left: var(--spine-x);
  top: 0.75rem;
  bottom: calc(-1 * var(--space-6));
  width: 2px;
  background: var(--color-border-strong);
  border-radius: 2px;
  z-index: 0;
}

.role + .role:not(:last-child)::before {
  top: calc(var(--space-6) + 0.75rem);
}

/* Segment above this dot so the previous gap meets the hollow markers. */
.role + .role::after {
  content: '';
  position: absolute;
  left: var(--spine-x);
  top: 0;
  height: calc(var(--space-6) + 0.75rem);
  width: 2px;
  background: var(--color-border-strong);
  border-radius: 2px;
  z-index: 0;
}

/* Accent only from the current role down into the next. */
.role.is-current:not(:last-child)::before {
  background: linear-gradient(var(--color-accent-bright), var(--color-accent));
}

.role.is-current + .role::after {
  background: linear-gradient(var(--color-accent), var(--color-border-strong));
}

.role__dot {
  position: absolute;
  left: var(--dot-left);
  top: 0.35rem;
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  background: var(--color-surface);
  border: 2px solid var(--color-border-strong);
  z-index: 1;
}

.role + .role .role__dot {
  top: calc(var(--space-6) + 0.35rem);
}

.role.is-current .role__dot {
  border-color: var(--color-accent);
  background: var(--color-accent-bright);
  box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.18);
}

.role__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.85rem;
  margin-bottom: 0.7rem;
}

.role__title {
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.role__at {
  color: var(--color-ink-muted);
  font-weight: 600;
  margin-inline: 0.15rem 0.35rem;
}

.role__company {
  color: var(--color-accent);
  font-weight: 700;
  text-decoration: none;
}

.role__company:hover {
  text-decoration: underline;
}

.role__dates {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--color-ink-muted);
}

.role__summary {
  color: var(--color-ink-soft);
  line-height: 1.65;
  max-width: 46rem;
  margin-bottom: 1.1rem;
}

.role__projects {
  display: grid;
  gap: 0.55rem;
}

.role__projects-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.role__project-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.role__project {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 2rem;
  padding: 0 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-side);
  color: var(--color-ink-soft);
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.role__project::after {
  content: '→';
  color: var(--color-ink-muted);
}

.role__project:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.role__project:focus-visible {
  box-shadow: var(--focus-ring-light);
}

@media (max-width: 767px) {
  .roles {
    --dot-left: -1.75rem;

    padding: 1.25rem 1.25rem 1.4rem 2.6rem;
  }

  .role__dates {
    margin-left: 0;
    flex-basis: 100%;
  }
}
</style>
