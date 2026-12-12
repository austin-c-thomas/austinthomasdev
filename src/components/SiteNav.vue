<template>
  <header class="site-nav" :class="{ 'is-open': menuOpen }">
    <div class="site-nav__inner page">
      <a class="site-nav__brand" href="#hero" @click="closeMenu">{{ name }}</a>

      <button
        class="site-nav__toggle"
        type="button"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="site-nav-panel"
        @click="menuOpen = !menuOpen"
      >
        <span class="visually-hidden">{{ menuOpen ? 'Close menu' : 'Open menu' }}</span>
        <span aria-hidden="true">{{ menuOpen ? 'Close' : 'Menu' }}</span>
      </button>

      <div id="site-nav-panel" class="site-nav__panel">
        <nav class="site-nav__links" aria-label="Sections">
          <a
            v-for="section in navSections"
            :key="section.id"
            class="site-nav__link"
            :class="{ 'is-active': activeId === section.id }"
            :href="`#${section.id}`"
            @click="closeMenu"
          >
            {{ section.navLabel }}
          </a>
        </nav>

        <a
          class="site-nav__resume"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          @click="closeMenu"
        >
          Resume
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { name } from '@/content/site.js'
import { navSections } from '@/content/nav.js'

const menuOpen = ref(false)
const activeId = ref(navSections[0]?.id ?? 'hero')
let observer

const closeMenu = () => {
  menuOpen.value = false
}

onMounted(() => {
  const targets = navSections
    .map((section) => document.getElementById(section.id))
    .filter(Boolean)

  if (!targets.length || typeof IntersectionObserver === 'undefined') {
    return
  }

  const visibleHeightById = new Map()

  const syncActive = () => {
    let bestId = activeId.value
    let bestHeight = -1

    visibleHeightById.forEach((height, id) => {
      if (height > bestHeight) {
        bestHeight = height
        bestId = id
      }
    })

    if (bestHeight > 0) {
      activeId.value = bestId
    }
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id
        if (!id) {
          return
        }

        if (entry.isIntersecting) {
          visibleHeightById.set(id, entry.intersectionRect.height)
        } else {
          visibleHeightById.delete(id)
        }
      })

      syncActive()
    },
    {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    },
  )

  targets.forEach((el) => observer.observe(el))
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(10px);
  background: color-mix(in srgb, var(--color-paper) 86%, transparent);
  border-bottom: 1px solid var(--color-border);
}

.site-nav__inner {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  min-height: var(--nav-height);
}

.site-nav__brand {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: none;
  letter-spacing: -0.02em;
  margin-right: auto;
}

.site-nav__brand:hover {
  color: var(--color-accent);
}

.site-nav__toggle {
  display: none;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-size: var(--font-size-small);
  padding: var(--space-2) var(--space-3);
  cursor: pointer;
}

.site-nav__panel {
  display: flex;
  align-items: baseline;
  gap: var(--space-5);
}

.site-nav__links {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.site-nav__link {
  font-size: var(--font-size-nav);
  color: var(--color-ink-muted);
  text-decoration: none;
  padding-block: var(--space-1);
  border-bottom: 2px solid transparent;
}

.site-nav__link:hover,
.site-nav__link:focus-visible {
  color: var(--color-ink);
}

.site-nav__link.is-active {
  color: var(--color-ink);
  border-bottom-color: var(--color-accent);
}

.site-nav__resume {
  display: inline-flex;
  align-items: center;
  font-size: var(--font-size-nav);
  font-weight: 600;
  color: var(--color-paper);
  background: var(--color-accent);
  text-decoration: none;
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-accent);
}

.site-nav__resume:hover {
  background: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
  color: var(--color-paper);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 767px) {
  .site-nav__toggle {
    display: inline-flex;
  }

  .site-nav__panel {
    display: none;
    position: absolute;
    inset-inline: 0;
    top: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-4);
    padding: var(--space-4) var(--page-gutter) var(--space-5);
    background: var(--color-paper);
    border-bottom: 1px solid var(--color-border);
  }

  .site-nav.is-open .site-nav__panel {
    display: flex;
  }

  .site-nav__links {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-3);
  }

  .site-nav__resume {
    width: fit-content;
  }
}
</style>
