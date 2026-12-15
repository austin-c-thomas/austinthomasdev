<template>
  <section
    id="projects"
    ref="target"
    class="projects page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="projects-title"
  >
    <SectionHeader index="02" title="Projects" heading-id="projects-title" />

    <div class="projects__browser">
      <div ref="picker" class="projects__picker">
        <button
          class="projects__step"
          type="button"
          aria-label="Previous project"
          @click="step(-1)"
        >
          <span aria-hidden="true">←</span>
        </button>

        <label class="projects__select">
          <span class="projects__select-meta">
            {{ selectedGroupLabel }} · {{ selectedIndex + 1 }} of {{ orderedIds.length }}
          </span>
          <select
            :value="selectedId"
            aria-label="Choose a project"
            @change="pick($event.target.value)"
          >
            <optgroup v-for="group in groupedProjects" :key="group.id" :label="group.label">
              <option v-for="project in group.items" :key="project.id" :value="project.id">
                {{ project.title }}
              </option>
            </optgroup>
          </select>
        </label>

        <button
          class="projects__step"
          type="button"
          aria-label="Next project"
          @click="step(1)"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div
        class="projects__list"
        role="tablist"
        aria-label="Projects"
        aria-orientation="vertical"
        @keydown="onListKeydown"
      >
        <div
          v-for="group in groupedProjects"
          :key="group.id"
          class="projects__group"
          role="presentation"
        >
          <p :id="`group-${group.id}`" class="projects__group-label" aria-hidden="true">
            {{ group.label }}
          </p>
          <button
            v-for="project in group.items"
            :id="`tab-${project.id}`"
            :key="project.id"
            :ref="(el) => setTabRef(project.id, el)"
            class="projects__tab"
            :class="{ 'is-active': project.id === selectedId }"
            type="button"
            role="tab"
            :aria-selected="project.id === selectedId ? 'true' : 'false'"
            aria-controls="project-panel"
            :aria-describedby="`group-${group.id}`"
            :tabindex="project.id === selectedId ? 0 : -1"
            @click="selectProject(project.id)"
          >
            {{ project.title }}
          </button>
        </div>
      </div>

      <Transition name="project-swap" mode="out-in">
        <article
          id="project-panel"
          ref="panel"
          :key="selectedProject.id"
          class="project"
          role="tabpanel"
          tabindex="0"
          :aria-labelledby="`tab-${selectedProject.id}`"
        >
          <header class="project__head">
            <p class="project__meta">
              {{ selectedProject.organization }} · {{ selectedProject.date }}
            </p>
            <h3 class="project__title">{{ selectedProject.title }}</h3>
            <p class="project__description">{{ selectedProject.description }}</p>
          </header>

          <dl v-if="selectedProject.metrics.length" class="project__metrics">
            <div
              v-for="metric in selectedProject.metrics"
              :key="metric.label"
              class="project__metric"
            >
              <dt>{{ metric.label }}</dt>
              <dd>{{ metric.value }}</dd>
            </div>
          </dl>

          <div class="project__body">
            <p v-for="(paragraph, index) in selectedProject.body" :key="index">
              {{ paragraph }}
            </p>

            <blockquote v-if="selectedProject.quote" class="project__quote">
              <p>“{{ selectedProject.quote.text }}”</p>
              <footer>{{ selectedProject.quote.source }}</footer>
            </blockquote>

            <a
              v-if="selectedProject.url"
              class="project__link"
              :href="selectedProject.url"
              target="_blank"
              rel="noopener noreferrer"
            >Visit the site</a>
          </div>

          <footer class="project__specs">
            <div v-if="selectedProject.technologies.length" class="project__spec">
              <p class="project__spec-label">Technologies</p>
              <ul>
                <li v-for="item in selectedProject.technologies" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div v-if="selectedProject.integrations.length" class="project__spec">
              <p class="project__spec-label">APIs / integrations</p>
              <ul>
                <li v-for="item in selectedProject.integrations" :key="item">{{ item }}</li>
              </ul>
            </div>
          </footer>
        </article>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { useInView } from '@/composables/useInView.js'
import { useSelectedProject } from '@/composables/useSelectedProject.js'
import { projectGroups, projects } from '@/content/projects.js'

const { target, isInView } = useInView()
const { selectedId, selectedProject, selectProject } = useSelectedProject()

const groupedProjects = computed(() =>
  projectGroups
    .map((group) => ({
      ...group,
      items: projects.filter((project) => project.group === group.id),
    }))
    .filter((group) => group.items.length),
)

const orderedIds = computed(() => groupedProjects.value.flatMap((group) => group.items.map((p) => p.id)))

const tabRefs = new Map()
const setTabRef = (id, el) => {
  if (el) {
    tabRefs.set(id, el)
  } else {
    tabRefs.delete(id)
  }
}

const picker = ref(null)
const panel = ref(null)

const selectedIndex = computed(() => orderedIds.value.indexOf(selectedId.value))
const selectedGroupLabel = computed(
  () => projectGroups.find((group) => group.id === selectedProject.value.group)?.label ?? '',
)

// The mobile picker stays pinned under the nav while a long project is read, so
// switching from there jumps back to the top of the new project.
const pick = (id) => {
  selectProject(id)
  const pickerBottom = picker.value?.getBoundingClientRect().bottom ?? 0
  const panelTop = panel.value?.getBoundingClientRect().top ?? pickerBottom
  if (panelTop < pickerBottom) {
    window.scrollBy({ top: panelTop - pickerBottom - 12 })
  }
}

const step = (delta) => {
  const ids = orderedIds.value
  pick(ids[(selectedIndex.value + delta + ids.length) % ids.length])
}

const onListKeydown = (event) => {
  const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
  if (!keys.includes(event.key)) {
    return
  }
  event.preventDefault()
  const ids = orderedIds.value
  const current = ids.indexOf(selectedId.value)
  let next = current
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    next = (current + 1) % ids.length
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    next = (current - 1 + ids.length) % ids.length
  } else if (event.key === 'Home') {
    next = 0
  } else if (event.key === 'End') {
    next = ids.length - 1
  }
  selectProject(ids[next])
  tabRefs.get(ids[next])?.focus()
}
</script>

<style scoped>
.projects {
  padding-block: var(--space-8);
}

.projects__browser {
  display: grid;
  grid-template-columns: 15.5rem minmax(0, 1fr);
  gap: var(--space-6);
  align-items: start;
}

.projects__list {
  position: sticky;
  top: calc(var(--nav-height) + 1.5rem);
  display: grid;
  gap: var(--space-5);
}

.projects__group {
  display: grid;
  gap: 0.2rem;
}

.projects__group-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  margin-bottom: 0.35rem;
  padding-left: 0.85rem;
}

.projects__tab {
  display: flex;
  align-items: center;
  min-height: var(--tap-min);
  padding: 0.5rem 0.85rem;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-ink-soft);
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}

.projects__tab:hover {
  background: var(--color-surface);
  color: var(--color-ink);
}

.projects__tab.is-active {
  background: var(--color-surface);
  border-color: var(--color-border);
  box-shadow: var(--shadow-panel);
  color: var(--color-ink);
}

.projects__tab.is-active:focus-visible {
  box-shadow: var(--shadow-panel), var(--focus-ring-light);
}

.projects__tab.is-active::after {
  content: '';
  margin-left: auto;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-accent-bright);
}

.project {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-panel);
  overflow: hidden;
}

.project__head {
  padding: 1.6rem 1.6rem 1.2rem;
}

.project__meta {
  font-family: var(--font-mono);
  font-size: var(--font-size-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 0.5rem;
}

.project__title {
  font-size: clamp(1.4rem, 2.4vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-ink);
  margin-bottom: 0.4rem;
}

.project__description {
  color: var(--color-ink-soft);
  font-size: 1.05rem;
}

.project__metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 1px;
  border-block: 1px solid var(--color-border);
  background: var(--color-border);
}

.project__metric {
  flex: 1 1 10rem;
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  padding: 1rem 1.25rem;
  background: var(--color-side);
}

.project__metric dd {
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-ink);
  margin-bottom: 0.15rem;
}

.project__metric dt {
  color: var(--color-ink-muted);
  font-size: 0.84rem;
  font-weight: 600;
}

.project__body {
  padding: 1.3rem 1.6rem 0.4rem;
}

.project__head + .project__body {
  padding-top: 0;
}

.project__body p {
  color: var(--color-ink-soft);
  margin-bottom: var(--space-4);
}

.project__quote {
  margin: 0 0 var(--space-4);
  padding: 1rem 1.2rem;
  border-radius: 12px;
  background: var(--color-side);
  border: 1px solid var(--color-border);
}

.project__quote p {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-ink);
  margin-bottom: 0.3rem;
}

.project__quote footer {
  font-size: 0.85rem;
  color: var(--color-ink-muted);
}

.project__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: var(--space-4);
  color: var(--color-accent);
  font-weight: 700;
  text-decoration: none;
}

.project__link::after {
  content: '→';
  transition: transform 0.15s ease;
}

.project__link:hover {
  color: var(--color-accent-hover);
}

.project__link:hover::after {
  transform: translateX(0.2rem);
}

.project__specs {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2.5rem;
  padding: 1rem 1.6rem 1.4rem;
  border-top: 1px solid var(--color-border);
}

.project__spec-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  margin-bottom: 0.5rem;
}

.project__spec ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.project__spec li {
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  background: var(--color-side);
  border: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-ink-soft);
}

.projects__picker {
  display: none;
}

@media (max-width: 899px) {
  .projects__browser {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }

  .projects__list {
    display: none;
  }

  .projects__picker {
    position: sticky;
    top: calc(var(--nav-height) + 0.5rem);
    z-index: 5;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(10px);
    border: 1px solid var(--color-border);
    border-radius: 14px;
    box-shadow: var(--shadow-panel);
  }

  .projects__step {
    display: inline-grid;
    place-items: center;
    width: var(--tap-min);
    height: var(--tap-min);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background: var(--color-side);
    color: var(--color-ink);
    font: inherit;
    font-size: 1.05rem;
    font-weight: 700;
    cursor: pointer;
  }

  .projects__step:active {
    background: var(--color-border);
  }

  .projects__step:focus-visible {
    box-shadow: var(--focus-ring-light);
  }

  .projects__select {
    position: relative;
    display: grid;
    min-width: 0;
    padding-inline: 0.35rem 1.4rem;
  }

  .projects__select::after {
    content: '';
    position: absolute;
    right: 0.35rem;
    bottom: 0.55rem;
    width: 0.45rem;
    height: 0.45rem;
    border-right: 2px solid var(--color-ink-muted);
    border-bottom: 2px solid var(--color-ink-muted);
    transform: rotate(45deg);
    pointer-events: none;
  }

  .projects__select-meta {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  .projects__select select {
    appearance: none;
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--color-ink);
    font: inherit;
    font-size: 1rem;
    font-weight: 700;
    text-overflow: ellipsis;
    cursor: pointer;
  }

  /* Native select already shows the chosen project; no extra ring on tap. */
  .projects__select select:focus,
  .projects__select select:focus-visible {
    outline: none;
    box-shadow: none;
  }
}
</style>
