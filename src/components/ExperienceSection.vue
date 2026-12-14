<template>
  <section
    id="experience"
    ref="target"
    class="experience page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="experience-title"
  >
    <SectionHeader index="01" title="Work history" heading-id="experience-title" />

    <ol class="companies">
      <li v-for="company in experience" :key="company.company" class="company">
        <header class="company__meta">
          <div class="company__meta-inner">
          <h3 class="company__name">
            <a
              v-if="company.companyLink"
              :href="company.companyLink"
              target="_blank"
              rel="noopener noreferrer"
            >{{ company.company }}</a>
            <template v-else>{{ company.company }}</template>
          </h3>
          <p class="company__about">{{ company.about }}</p>
          <p class="company__dates">{{ company.from }} – {{ company.to }}</p>
          </div>
        </header>

        <ol class="roles">
          <li
            v-for="(role, index) in company.roles"
            :key="role.title"
            class="role"
            :class="{ 'is-current': role.to === 'Present' }"
          >
            <span class="role__dot" aria-hidden="true"></span>

            <div class="role__head">
              <h4 class="role__title">{{ role.title }}</h4>
              <span v-if="index === 0 && company.roles.length > 1" class="role__badge">
                Promoted {{ role.from }}
              </span>
              <p class="role__dates">{{ role.from }} – {{ role.to }}</p>
            </div>

            <p v-if="role.summary" class="role__summary">{{ role.summary }}</p>

            <ul class="role__bullets">
              <li v-for="(bullet, bulletIndex) in role.bullets" :key="bulletIndex">{{ bullet }}</li>
            </ul>

            <p v-if="role.projects.length" class="role__projects">
              <span class="role__projects-label">Related projects</span>
              <a
                v-for="id in role.projects"
                :key="id"
                class="role__project"
                href="#projects"
                @click="openProject(id)"
              >{{ projectTitle(id) }}</a>
            </p>
          </li>
        </ol>
      </li>
    </ol>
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
    const target = tab?.offsetParent ? tab : document.querySelector('#projects select')
    target?.focus({ preventScroll: true })
  })
}
</script>

<style scoped>
.experience {
  padding-block: var(--space-9) var(--space-8);
}

.companies {
  list-style: none;
  display: grid;
  gap: var(--space-6);
}

.company {
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-panel);
  /* clip, not hidden: hidden would make this the scroll container and stop the sticky company meta */
  overflow: clip;
}

.company__meta {
  padding: 1.6rem 1.5rem;
  background: var(--color-side);
  border-right: 1px solid var(--color-border);
}

.company__meta-inner {
  position: sticky;
  top: calc(var(--nav-height) + 1.6rem);
}

.company__name {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.1;
  color: var(--color-ink);
  margin-bottom: 0.35rem;
}

.company__name a {
  color: inherit;
  text-decoration: none;
}

.company__name a:hover {
  color: var(--color-accent);
}

.company__about {
  color: var(--color-ink-muted);
  font-size: 0.9rem;
  line-height: 1.45;
  margin-bottom: 0.9rem;
}

.company__dates {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--color-ink-soft);
}

.roles {
  --dot-left: -1.95rem;

  list-style: none;
  padding: 1.6rem 1.6rem 1.6rem 3.1rem;
}

.role {
  position: relative;
}

.role:not(:last-child)::before {
  content: '';
  position: absolute;
  left: calc(var(--dot-left) + 0.4rem - 1px);
  top: 1.15rem;
  bottom: calc(-2 * var(--space-6) - 0.35rem);
  width: 2px;
  background: linear-gradient(var(--color-accent-bright), var(--color-border-strong));
  border-radius: 2px;
}

.role + .role:not(:last-child)::before {
  top: calc(var(--space-6) + 1.15rem);
}

.role + .role {
  margin-top: var(--space-6);
  padding-top: var(--space-6);
  border-top: 1px dashed var(--color-border-strong);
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
  align-items: center;
  gap: 0.4rem 0.7rem;
  margin-bottom: 0.6rem;
}

.role__title {
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-ink);
}

.role__badge {
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: rgba(20, 184, 166, 0.12);
  color: var(--color-accent);
  font-size: 0.75rem;
  font-weight: 700;
}

.role__dates {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--color-ink-muted);
}

.role__summary {
  color: var(--color-ink);
  margin-bottom: 0.85rem;
}

.role__bullets {
  list-style: none;
  display: grid;
  gap: 0.55rem;
  margin-bottom: 1.1rem;
}

.role__bullets li {
  position: relative;
  padding-left: 1.1rem;
  color: var(--color-ink-soft);
}

.role__bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 6px;
  height: 2px;
  background: var(--color-accent-bright);
}

.role__projects {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.role__projects-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  margin-right: 0.35rem;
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
  .company {
    grid-template-columns: 1fr;
  }

  .company__meta-inner {
    display: contents;
  }

  .company__meta {
    padding: 1.1rem 1.25rem;
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }

  .company__about {
    margin-bottom: 0.4rem;
  }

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
