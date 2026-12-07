import { onBeforeUnmount, ref, type Ref } from 'vue'

export interface SelectOption {
  value: string
  label: string
}

/**
 * Open/active-option state, outside-click and keyboard behaviour for
 * `NxSelect.vue` — a WAI-ARIA "select-only" combobox (real DOM focus never
 * leaves the trigger; the listbox is presentational and driven entirely by
 * `aria-activedescendant` + these indices).
 */
export function useSelect(params: {
  options: Ref<SelectOption[]>
  modelValue: Ref<string>
  rootEl: Ref<HTMLElement | null>
  onSelect: (value: string) => void
  onBlur?: () => void
}) {
  const isOpen = ref(false)
  const activeIndex = ref(-1)

  function currentIndex() {
    return params.options.value.findIndex((o) => o.value === params.modelValue.value)
  }

  function onDocumentMouseDown(event: MouseEvent) {
    if (params.rootEl.value && !params.rootEl.value.contains(event.target as Node)) {
      close()
      params.onBlur?.()
    }
  }

  function open(startIndex?: number) {
    if (isOpen.value) return
    isOpen.value = true
    const current = currentIndex()
    activeIndex.value = startIndex ?? (current >= 0 ? current : 0)
    document.addEventListener('mousedown', onDocumentMouseDown, true)
  }

  function close() {
    if (!isOpen.value) return
    isOpen.value = false
    document.removeEventListener('mousedown', onDocumentMouseDown, true)
  }

  function toggle() {
    if (isOpen.value) close()
    else open()
  }

  function selectIndex(index: number) {
    const option = params.options.value[index]
    if (!option) return
    params.onSelect(option.value)
    close()
  }

  function move(delta: number) {
    const last = params.options.value.length - 1
    if (last < 0) return
    activeIndex.value = Math.min(last, Math.max(0, activeIndex.value + delta))
  }

  let typeaheadBuffer = ''
  let typeaheadTimer: ReturnType<typeof setTimeout> | null = null

  function handleTypeahead(key: string) {
    typeaheadBuffer += key.toLowerCase()
    if (typeaheadTimer) clearTimeout(typeaheadTimer)
    typeaheadTimer = setTimeout(() => {
      typeaheadBuffer = ''
    }, 600)

    const options = params.options.value
    const matchFrom = (start: number) => {
      for (let i = start; i < options.length; i++) {
        if (options[i]!.label.toLowerCase().startsWith(typeaheadBuffer)) return i
      }
      return -1
    }

    const searchStart = isOpen.value
      ? typeaheadBuffer.length > 1
        ? activeIndex.value
        : activeIndex.value + 1
      : 0
    let index = matchFrom(searchStart)
    if (index === -1) index = matchFrom(0)
    if (index === -1) return

    if (isOpen.value) {
      activeIndex.value = index
    } else {
      params.onSelect(options[index]!.value)
    }
  }

  function onKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (!isOpen.value) open()
        else selectIndex(activeIndex.value)
        break
      case 'ArrowDown':
        event.preventDefault()
        if (!isOpen.value) open()
        else move(1)
        break
      case 'ArrowUp':
        event.preventDefault()
        if (!isOpen.value) open()
        else move(-1)
        break
      case 'Home':
        if (isOpen.value) {
          event.preventDefault()
          activeIndex.value = 0
        }
        break
      case 'End':
        if (isOpen.value) {
          event.preventDefault()
          activeIndex.value = params.options.value.length - 1
        }
        break
      case 'Escape':
        if (isOpen.value) {
          event.preventDefault()
          close()
        }
        break
      case 'Tab':
        // Deliberately no preventDefault — Tab still moves focus normally,
        // this just closes the panel without selecting anything.
        if (isOpen.value) close()
        break
      default:
        if (event.key.length === 1 && /\S/.test(event.key) && !event.metaKey && !event.ctrlKey) {
          event.preventDefault()
          handleTypeahead(event.key)
        }
    }
  }

  onBeforeUnmount(() => {
    document.removeEventListener('mousedown', onDocumentMouseDown, true)
    if (typeaheadTimer) clearTimeout(typeaheadTimer)
  })

  return { isOpen, activeIndex, open, close, toggle, selectIndex, onKeydown }
}
