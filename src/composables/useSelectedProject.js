import { computed, ref } from 'vue'
import { projects } from '@/content/projects.js'

// Module-level so the experience timeline can open a project in the projects browser.
const selectedId = ref(projects[0]?.id ?? '')

export function useSelectedProject() {
  const selectedProject = computed(
    () => projects.find((project) => project.id === selectedId.value) ?? projects[0],
  )

  const selectProject = (id) => {
    if (projects.some((project) => project.id === id)) {
      selectedId.value = id
    }
  }

  return { selectedId, selectedProject, selectProject }
}
