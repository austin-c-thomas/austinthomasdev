<template>
  <header class="site-nav" :class="{ 'is-open': menuOpen, 'site-nav--dark': tone === 'dark' }">
    <div class="site-nav__inner page">
      <a class="site-nav__brand" href="#hero" @click="closeMenu">{{ name }}</a>

      <button
        ref="toggleEl"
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
            @click="goToSection(section.id)"
          >
            {{ section.navLabel }}
          </a>
        </nav>

        <a
          class="site-nav__resume"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          @click="closeMenu({ restoreFocus: menuOpen })"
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

defineProps({
  tone: {
    type: String,
    default: 'dark',
  },
})

const menuOpen = ref(false)
const activeId = ref('')
const toggleEl = ref(null)
let observer

const closeMenu = ({ restoreFocus = false } = {}) => {
  menuOpen.value = false
  if (restoreFocus) {
    toggleEl.value?.focus()
  }
}

// The mobile panel hides the link that was just activated, so focus would fall back
// to the top of the page; move it to the chosen section and let the anchor scroll.
const goToSection = (id) => {
  closeMenu()
  const section = document.getElementById(id)
  if (!section) {
    return
  }
  section.tabIndex = -1
  section.focus({ preventScroll: true })
}

const onKeydown = (event) => {
  if (event.key === 'Escape' && menuOpen.value) {
    closeMenu({ restoreFocus: true })
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)

  // The hero is watched too so no nav link reads as active while it fills the screen.
  const targets = ['hero', ...navSections.map((section) => section.id)]
    .map((id) => document.getElementById(id))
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
      rootMargin: '0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    },
  )

  targets.forEach((el) => observer.observe(el))
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  observer?.disconnect()
})
</script>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  backdrop-filter: blur(16px);
  background: rgba(7, 11, 20, 0.94);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.site-nav__inner {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  min-height: var(--nav-height);
}

.site-nav__brand {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-hero-ink);
  text-decoration: none;
  letter-spacing: -0.03em;
  margin-right: auto;
}

.site-nav__brand:hover {
  color: #fff;
}

.site-nav__brand:focus-visible {
  box-shadow: var(--focus-ring);
}

.site-nav__toggle {
  display: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: var(--color-hero-ink);
  font: inherit;
  font-size: var(--font-size-small);
  font-weight: 600;
  min-height: var(--tap-min);
  min-width: var(--tap-min);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.site-nav__toggle:focus-visible {
  box-shadow: var(--focus-ring);
}

.site-nav__panel {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.site-nav__links {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  flex-wrap: wrap;
}

.site-nav__link {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-min);
  font-size: var(--font-size-nav);
  font-weight: 600;
  color: #c5d0dc;
  text-decoration: none;
  padding-block: var(--space-1);
  border-bottom: 2px solid transparent;
}

.site-nav__link:hover,
.site-nav__link:focus-visible {
  color: #fff;
}

.site-nav__link:focus-visible {
  box-shadow: var(--focus-ring);
}

.site-nav__link.is-active {
  color: #fff;
  border-bottom-color: var(--color-accent-bright);
}

.site-nav__resume {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: var(--tap-min);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--color-dark);
  background: #fff;
  text-decoration: none;
  padding: 0 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid #fff;
}

.site-nav__resume:hover {
  background: #e8eef5;
  border-color: #e8eef5;
  color: var(--color-dark);
}

.site-nav__resume:focus-visible {
  box-shadow: var(--focus-ring);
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
    align-items: center;
    justify-content: center;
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
    background: rgba(7, 11, 20, 0.98);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    max-height: calc(100dvh - var(--nav-height));
    overflow-y: auto;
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
