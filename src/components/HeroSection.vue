<template>
  <section
    id="hero"
    ref="shell"
    class="hero"
    aria-labelledby="hero-headline"
    @pointermove="onPointerMove"
  >
    <canvas ref="canvas" class="hero__canvas" aria-hidden="true"></canvas>
    <div
      class="hero__spotlight"
      :style="spotlightStyle"
      aria-hidden="true"
    ></div>

    <div class="hero__inner page motion-hero">
      <p class="hero__role">{{ roleLabel }}</p>
      <h1 id="hero-headline" class="hero__headline">{{ hero.headline }}</h1>
      <p class="hero__tagline">{{ hero.tagline }}</p>
      <p class="hero__statement">{{ hero.statement }}</p>

      <dl v-if="metrics.length" class="hero__metrics">
        <div v-for="metric in metrics" :key="metric.label" class="hero__metric">
          <dt>{{ metric.label }}</dt>
          <dd>{{ metric.value }}</dd>
        </div>
      </dl>

      <div class="hero__ctas">
        <a
          class="hero__cta hero__cta--primary"
          :href="hero.primaryCta.href"
          :target="hero.primaryCta.external ? '_blank' : undefined"
          :rel="hero.primaryCta.external ? 'noopener noreferrer' : undefined"
        >
          {{ hero.primaryCta.label }}
        </a>
        <a
          class="hero__cta hero__cta--ghost"
          :href="hero.secondaryCta.href"
          :target="hero.secondaryCta.external ? '_blank' : undefined"
          :rel="hero.secondaryCta.external ? 'noopener noreferrer' : undefined"
        >
          {{ hero.secondaryCta.label }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { hero, roleLabel, yearsShippingProductionAi } from '@/content/site.js'

const metrics = computed(() =>
  hero.metrics.map((metric) =>
    metric.id === 'ai-years'
      ? { ...metric, value: yearsShippingProductionAi() }
      : metric,
  ),
)

const shell = ref(null)
const canvas = ref(null)
const spotX = ref('70%')
const spotY = ref('30%')
const reduceMotion = ref(false)

let raf = 0
let points = []
let ctx
let motionQuery
let visibilityObserver
let heroVisible = true

const spotlightStyle = computed(() => ({
  left: spotX.value,
  top: spotY.value,
  opacity: reduceMotion.value ? '0.7' : undefined,
}))

const onPointerMove = (event) => {
  if (reduceMotion.value || !shell.value) {
    return
  }
  const rect = shell.value.getBoundingClientRect()
  spotX.value = `${event.clientX - rect.left}px`
  spotY.value = `${event.clientY - rect.top}px`
}

const resizeCanvas = () => {
  if (!shell.value || !canvas.value || !ctx) {
    return
  }
  const rect = shell.value.getBoundingClientRect()
  const dpr = window.devicePixelRatio || 1
  canvas.value.width = Math.floor(rect.width * dpr)
  canvas.value.height = Math.floor(rect.height * dpr)
  canvas.value.style.width = `${rect.width}px`
  canvas.value.style.height = `${rect.height}px`
}

const draw = () => {
  if (!canvas.value || !ctx) {
    return
  }
  const w = canvas.value.width
  const h = canvas.value.height
  const dpr = window.devicePixelRatio || 1
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = 'rgba(148, 163, 184, 0.55)'
  const abs = points.map((p) => ({ x: p.x * w, y: p.y * h }))

  for (let i = 0; i < abs.length; i++) {
    for (let j = i + 1; j < abs.length; j++) {
      const dist = Math.hypot(abs[i].x - abs[j].x, abs[i].y - abs[j].y)
      const max = 160 * dpr
      if (dist < max) {
        ctx.strokeStyle = `rgba(20,184,166,${(1 - dist / max) * 0.16})`
        ctx.beginPath()
        ctx.moveTo(abs[i].x, abs[i].y)
        ctx.lineTo(abs[j].x, abs[j].y)
        ctx.stroke()
      }
    }
  }

  for (const p of abs) {
    ctx.beginPath()
    ctx.arc(p.x, p.y, 1.6 * dpr, 0, Math.PI * 2)
    ctx.fill()
  }

  if (!reduceMotion.value && heroVisible) {
    for (const p of points) {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > 1) {
        p.vx *= -1
      }
      if (p.y < 0 || p.y > 1) {
        p.vy *= -1
      }
    }
    raf = requestAnimationFrame(draw)
  }
}

const onResize = () => {
  resizeCanvas()
  if (reduceMotion.value) {
    draw()
  }
}

const onMotionChange = (event) => {
  reduceMotion.value = event.matches
  cancelAnimationFrame(raf)
  draw()
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduceMotion.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotionChange)

  points = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00025,
    vy: (Math.random() - 0.5) * 0.00025,
  }))

  if (canvas.value) {
    ctx = canvas.value.getContext('2d')
    resizeCanvas()
    draw()
  }

  window.addEventListener('resize', onResize)

  // Stop the drift loop once the hero scrolls away instead of animating off screen.
  if (shell.value && typeof IntersectionObserver !== 'undefined') {
    visibilityObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (heroVisible) {
        draw()
      }
    })
    visibilityObserver.observe(shell.value)
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', onResize)
  motionQuery?.removeEventListener('change', onMotionChange)
  visibilityObserver?.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: calc(88vh - var(--nav-height));
  padding-block: 5rem 6rem;
}

.hero__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.hero__spotlight {
  position: absolute;
  width: 42rem;
  height: 42rem;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  background: radial-gradient(circle, rgba(20, 184, 166, 0.16), transparent 62%);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
}

.hero__inner {
  position: relative;
  z-index: 2;
}

.hero__role {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-mono);
  font-size: var(--font-size-mono);
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-accent-bright);
  margin-bottom: 1.25rem;
}

.hero__role::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-accent-bright);
  box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.18);
}

.hero__headline {
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 7vw, 5rem);
  font-weight: 800;
  letter-spacing: -0.05em;
  line-height: 1;
  color: var(--color-hero-ink);
  margin-bottom: 0.75rem;
}

.hero__tagline {
  font-size: clamp(1.5rem, 3.4vw, 2.4rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.15;
  color: var(--color-hero-muted);
  max-width: 22ch;
  margin-bottom: 1.75rem;
}

.hero__statement {
  color: var(--color-hero-muted);
  font-size: var(--font-size-lead);
  line-height: 1.6;
  max-width: 38rem;
  margin-bottom: 1.5rem;
}

.hero__metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 1px;
  max-width: 28rem;
  margin-bottom: 2rem;
  border: 1px solid var(--color-hero-line);
  background: var(--color-hero-line);
  border-radius: 12px;
  overflow: hidden;
}

.hero__metric {
  flex: 1 1 8rem;
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  padding: 0.85rem 1.1rem;
  background: rgba(255, 255, 255, 0.03);
}

.hero__metric dd {
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--color-hero-ink);
  margin-bottom: 0.15rem;
}

.hero__metric dt {
  color: var(--color-hero-muted);
  font-size: 0.8rem;
  font-weight: 600;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: var(--tap-min);
  padding: 0 1.1rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
}

.hero__cta:focus-visible {
  box-shadow: var(--focus-ring);
}

.hero__cta--primary {
  background: #fff;
  color: var(--color-dark);
  border: 1px solid #fff;
}

.hero__cta--primary:hover {
  background: #e8eef5;
  border-color: #e8eef5;
  color: var(--color-dark);
}

.hero__cta--ghost {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.hero__cta--ghost:hover {
  border-color: rgba(255, 255, 255, 0.4);
  color: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .hero__spotlight {
    transition: none;
  }
}
</style>
