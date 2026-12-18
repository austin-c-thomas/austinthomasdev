<template>
  <section
    id="ai"
    ref="target"
    class="ai page motion-reveal"
    :class="{ 'is-in-view': isInView }"
    aria-labelledby="ai-title"
  >
    <SectionHeader index="03" :title="aiSection.title" heading-id="ai-title" />

    <div class="ai__layout">
      <div
        class="ai__tabs"
        role="tablist"
        aria-label="AI topics"
        @keydown="onSwitchKeydown"
      >
        <button
          v-for="view in views"
          :id="`ai-tab-${view.id}`"
          :key="view.id"
          :ref="(el) => setTabRef(view.id, el)"
          class="ai__tab"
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
        <article
          :id="`ai-panel-${activeView.id}`"
          :key="activeView.id"
          class="ai__card"
          role="tabpanel"
          tabindex="0"
          :aria-labelledby="`ai-tab-${activeView.id}`"
        >
          <header class="ai__head">
            <p class="ai__meta">{{ activeView.index }}</p>
            <h3 class="ai__heading">{{ activeView.label }}</h3>
          </header>

          <div class="ai__body">
            <template v-for="(block, index) in activeView.blocks" :key="index">
              <blockquote v-if="typeof block === 'object' && block.type === 'quote'" class="ai__quote">
                <p>“{{ block.text }}”</p>
              </blockquote>
              <p
                v-else
                :class="{
                  'ai__lead': typeof block === 'object' && block.type === 'lead',
                  'ai__closing': typeof block === 'object' && block.type === 'closing',
                }"
              >
                {{ typeof block === 'string' ? block : block.text }}
              </p>
            </template>
          </div>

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

.ai__layout {
  display: grid;
  gap: var(--space-4);
}

.ai__tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.3rem;
  padding: 0.4rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: var(--shadow-panel);
}

.ai__tab {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 2.85rem;
  padding: 0.6rem 1rem;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--color-ink-muted);
  font: inherit;
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  text-align: center;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.ai__tab:hover {
  background: var(--color-side);
  color: var(--color-ink);
}

.ai__tab.is-active {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: #fff;
  box-shadow: 0 6px 16px rgba(12, 18, 34, 0.16);
}

.ai__tab.is-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0.4rem;
  width: 1.25rem;
  height: 3px;
  border-radius: 999px;
  background: var(--color-accent-bright);
  transform: translateX(-50%);
}

.ai__tab:focus-visible {
  box-shadow: var(--focus-ring-light);
}

.ai__tab.is-active:focus-visible {
  box-shadow: 0 6px 16px rgba(12, 18, 34, 0.16), var(--focus-ring);
}

.ai__card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-panel);
  overflow: hidden;
}

.ai__head {
  padding: 1.6rem 2rem 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.ai__meta {
  font-family: var(--font-mono);
  font-size: var(--font-size-mono);
  letter-spacing: 0.06em;
  color: var(--color-accent);
  margin-bottom: 0.4rem;
}

.ai__heading {
  font-size: clamp(1.35rem, 2.2vw, 1.65rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-ink);
}

.ai__body {
  padding: 1.65rem 2rem 1.85rem;
  max-width: 48rem;
}

.ai__body p {
  color: var(--color-ink-soft);
  font-size: 1.03rem;
  line-height: 1.72;
  margin-bottom: 1.15rem;
}

.ai__body p:last-child {
  margin-bottom: 0;
}

.ai__body p.ai__lead {
  color: var(--color-ink);
  font-size: 1.18rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: -0.015em;
}

.ai__body p.ai__closing {
  color: var(--color-ink);
  font-weight: 600;
}

.ai__quote {
  margin: 1.25rem 0 1.4rem;
  padding: 0.95rem 1.25rem;
  border-left: 3px solid var(--color-accent-bright);
  border-radius: 0 12px 12px 0;
  background: var(--color-side);
}

.ai__quote p {
  color: var(--color-ink);
  font-size: 1.08rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: -0.01em;
  margin: 0;
}

.ai__projects {
  display: grid;
  gap: 0.65rem;
  padding: 1.15rem 2rem 1.35rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-side);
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
  background: var(--color-surface);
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
  .ai__tabs {
    padding: 0.35rem;
    gap: 0.25rem;
  }

  .ai__tab {
    min-height: var(--tap-min);
    padding: 0.55rem 0.65rem;
    font-size: 0.9rem;
    line-height: 1.25;
  }

  .ai__tab.is-active::after {
    display: none;
  }

  .ai__head {
    padding: 1.3rem 1.25rem 1.05rem;
  }

  .ai__body {
    padding: 1.25rem 1.25rem 1.45rem;
  }

  .ai__projects {
    padding: 1rem 1.25rem 1.2rem;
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
