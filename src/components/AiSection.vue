<template>
  <section
    id="ai"
    ref="target"
    class="ai page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="ai-title"
  >
    <SectionHeader index="03" :title="aiSection.title" heading-id="ai-title" />

    <div class="ai__card">
      <div
        class="ai__switch"
        role="tablist"
        aria-label="AI topics"
        @keydown="onSwitchKeydown"
      >
        <button
          v-for="view in views"
          :id="`ai-tab-${view.id}`"
          :key="view.id"
          :ref="(el) => setTabRef(view.id, el)"
          class="ai__switch-btn"
          :class="{ 'is-active': view.id === activeId }"
          type="button"
          role="tab"
          :aria-selected="view.id === activeId ? 'true' : 'false'"
          :aria-controls="`ai-panel-${activeView.id}`"
          :tabindex="view.id === activeId ? 0 : -1"
          @click="selectView(view.id)"
        >
          {{ view.label }}
        </button>
      </div>

      <Transition name="ai-swap" mode="out-in">
        <div
          :id="`ai-panel-${activeView.id}`"
          :key="activeView.id"
          class="ai__panel"
          role="tabpanel"
          tabindex="0"
          :aria-labelledby="`ai-tab-${activeView.id}`"
        >
          <div class="ai__lead">
            <p v-for="(paragraph, index) in activeView.lead" :key="index">
              {{ paragraph }}
            </p>
          </div>

          <dl class="ai__proofs">
            <div v-for="proof in activeView.proofs" :key="proof.label" class="ai__proof">
              <dt>{{ proof.label }}</dt>
              <dd>{{ proof.text }}</dd>
            </div>
          </dl>

          <footer v-if="activeView.projects" class="ai__projects">
            <p class="ai__projects-label">{{ activeView.projectsLabel }}</p>
            <div class="ai__project-list">
              <a
                v-for="id in activeView.projects"
                :key="id"
                class="ai__project"
                href="#projects"
                @click="openProject(id)"
              >{{ projectTitle(id) }}</a>
            </div>
          </footer>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { useInView } from '@/composables/useInView.js'
import { useSelectedProject } from '@/composables/useSelectedProject.js'
import { aiSection } from '@/content/ai.js'
import { projects } from '@/content/projects.js'

const { target, isInView } = useInView()
const { selectProject } = useSelectedProject()

const views = [aiSection.views.product, aiSection.views.workflow]
const activeId = ref(aiSection.views.product.id)
const activeView = computed(() => views.find((view) => view.id === activeId.value) ?? views[0])

const selectView = (id) => {
  activeId.value = id
}

const projectTitle = (id) => projects.find((project) => project.id === id)?.title ?? id

const tabRefs = new Map()
const setTabRef = (id, el) => {
  if (el) {
    tabRefs.set(id, el)
  } else {
    tabRefs.delete(id)
  }
}

const openProject = (id) => {
  selectProject(id)
  setTimeout(() => {
    const tab = document.getElementById(`tab-${id}`)
    const targetEl = tab?.offsetParent ? tab : document.querySelector('#projects select')
    targetEl?.focus({ preventScroll: true })
  })
}

const onSwitchKeydown = (event) => {
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']
  if (!keys.includes(event.key)) {
    return
  }
  event.preventDefault()
  const ids = views.map((view) => view.id)
  const current = ids.indexOf(activeId.value)
  let next = current
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    next = (current + 1) % ids.length
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    next = (current - 1 + ids.length) % ids.length
  } else if (event.key === 'Home') {
    next = 0
  } else if (event.key === 'End') {
    next = ids.length - 1
  }
  selectView(ids[next])
  tabRefs.get(ids[next])?.focus()
}
</script>

<style scoped>
.ai {
  padding-block: var(--space-8);
}

.ai__card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-panel);
  overflow: hidden;
}

.ai__switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.3rem;
  padding: 0.55rem;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-side);
}

.ai__switch-btn {
  position: relative;
  min-height: 3rem;
  padding: 0.65rem 1rem;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--color-ink-muted);
  font: inherit;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.ai__switch-btn:hover {
  color: var(--color-ink);
  background: rgba(255, 255, 255, 0.55);
}

.ai__switch-btn.is-active {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: #fff;
  box-shadow: 0 8px 20px rgba(12, 18, 34, 0.18);
}

.ai__switch-btn.is-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0.45rem;
  width: 1.25rem;
  height: 3px;
  border-radius: 999px;
  background: var(--color-accent-bright);
  transform: translateX(-50%);
}

.ai__switch-btn:focus-visible {
  box-shadow: var(--focus-ring-light);
}

.ai__switch-btn.is-active:focus-visible {
  box-shadow: 0 8px 20px rgba(12, 18, 34, 0.18), var(--focus-ring);
}

.ai__panel {
  padding: 1.6rem 1.7rem 1.7rem;
}

.ai__lead {
  max-width: 44rem;
  margin-bottom: var(--space-6);
}

.ai__lead p {
  color: var(--color-ink-soft);
  font-size: 1.08rem;
  line-height: 1.65;
  margin-bottom: 0.9rem;
}

.ai__lead p:first-child {
  color: var(--color-ink);
  font-size: 1.2rem;
  font-weight: 650;
  line-height: 1.5;
  letter-spacing: -0.015em;
}

.ai__lead p:last-child {
  margin-bottom: 0;
}

.ai__proofs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin-bottom: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  overflow: hidden;
  background: var(--color-border);
}

.ai__proof {
  display: grid;
  gap: 0.45rem;
  padding: 1.1rem 1.15rem;
  background: var(--color-side);
}

.ai__proof dt {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.ai__proof dd {
  color: var(--color-ink);
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.45;
}

.ai__projects {
  display: grid;
  gap: 0.65rem;
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);
}

.ai__projects-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.ai__project-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.ai__project {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 2rem;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-side);
  color: var(--color-ink-soft);
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.ai__project::after {
  content: '→';
  color: var(--color-ink-muted);
  transition: transform 0.15s ease;
}

.ai__project:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.ai__project:hover::after {
  transform: translateX(0.15rem);
}

@media (max-width: 767px) {
  .ai__proofs {
    grid-template-columns: 1fr;
  }

  .ai__switch-btn {
    font-size: 0.9rem;
    padding-inline: 0.55rem;
  }

  .ai__panel {
    padding: 1.25rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .ai-swap-enter-active,
  .ai-swap-leave-active {
    transition:
      opacity 0.18s ease,
      transform 0.18s ease;
  }

  .ai-swap-enter-from,
  .ai-swap-leave-to {
    opacity: 0;
    transform: translateY(0.3rem);
  }
}
</style>
