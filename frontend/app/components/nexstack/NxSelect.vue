<template>
  <div ref="rootEl" class="nx-select">
    <label
      :id="labelId"
      :for="id"
      class="nx-mono nx-select__label"
      :class="{ 'has-error': error, 'is-active': isOpen || isFocused }"
    >
      {{ label }}
    </label>

    <button
      :id="id"
      :ref="(el) => $emit('register', el as HTMLElement | null)"
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :aria-controls="listboxId"
      :aria-labelledby="`${labelId} ${id}`"
      :aria-required="required"
      :aria-invalid="!!error"
      :aria-describedby="error ? errorId : undefined"
      :aria-activedescendant="isOpen && activeIndex >= 0 ? optionId(activeIndex) : undefined"
      class="nx-select__trigger"
      :class="{ 'has-error': error, 'is-open': isOpen }"
      @click="toggle"
      @keydown="onKeydown"
      @focus="isFocused = true"
      @blur="onTriggerBlur"
    >
      <span class="nx-select__value" :class="{ 'is-placeholder': !selectedOption }">
        {{ selectedOption ? selectedOption.label : placeholder }}
      </span>
      <svg
        class="nx-select__chevron"
        viewBox="0 0 14 14"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M3 5.5 7 9.5 11 5.5" />
      </svg>
    </button>

    <Transition name="nx-select-panel">
      <ul
        v-if="isOpen"
        :id="listboxId"
        role="listbox"
        class="nx-select__panel"
        :aria-labelledby="labelId"
      >
        <li
          v-for="(option, index) in normalizedOptions"
          :id="optionId(index)"
          :key="option.value"
          role="option"
          :aria-selected="option.value === modelValue"
          class="nx-select__option"
          :class="{ 'is-active': index === activeIndex, 'is-selected': option.value === modelValue }"
          @click="selectIndex(index)"
          @mousemove="activeIndex = index"
        >
          <span>{{ option.label }}</span>
          <svg
            v-if="option.value === modelValue"
            class="nx-select__check"
            viewBox="0 0 14 14"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M2.5 7.5 5.5 10.5 11.5 3.5" />
          </svg>
        </li>
      </ul>
    </Transition>

    <input type="hidden" :name="name" :value="modelValue" />

    <p v-if="error" :id="errorId" role="alert" class="nx-select__error">
      <span class="nx-select__error-icon" aria-hidden="true">!</span>{{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useSelect, type SelectOption } from '~/composables/useSelect'

  const props = defineProps<{
    id: string
    label: string
    options: readonly string[] | readonly SelectOption[]
    modelValue: string
    placeholder?: string
    required?: boolean
    error?: string
    name?: string
  }>()

  const emit = defineEmits<{
    'update:modelValue': [value: string]
    blur: []
    register: [el: HTMLElement | null]
  }>()

  const rootEl = ref<HTMLElement | null>(null)
  const isFocused = ref(false)

  const normalizedOptions = computed<SelectOption[]>(() =>
    props.options.map((option) =>
      typeof option === 'string' ? { value: option, label: option } : option
    )
  )
  const selectedOption = computed(() =>
    normalizedOptions.value.find((o) => o.value === props.modelValue)
  )

  const modelValueRef = computed(() => props.modelValue)

  const { isOpen, activeIndex, toggle, selectIndex, onKeydown } = useSelect({
    options: normalizedOptions,
    modelValue: modelValueRef,
    rootEl,
    onSelect: (value) => emit('update:modelValue', value),
    onBlur: () => emit('blur')
  })

  const listboxId = `${props.id}-listbox`
  const labelId = `${props.id}-label`
  const errorId = `${props.id}-error`
  function optionId(index: number) {
    return `${props.id}-option-${index}`
  }

  function onTriggerBlur() {
    isFocused.value = false
    // Outside-click already emits blur+closes; a real Tab-away blur (the
    // panel wasn't open, or closed via Tab/Esc rather than a click) still
    // needs to report touched-state here.
    if (!isOpen.value) emit('blur')
  }
</script>

<style scoped>
  .nx-select {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .nx-select__label {
    transition: color 250ms ease;
  }
  .nx-select__label.has-error {
    color: var(--nx-orange);
  }
  .nx-select__label.is-active:not(.has-error) {
    color: var(--nx-orange);
  }

  .nx-select__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    min-height: 52px;
    padding: 0;
    background: none;
    border: none;
    border-bottom: 1.5px solid color-mix(in srgb, var(--nx-ink) 40%, transparent);
    border-radius: 0;
    font-family: var(--nx-font-body);
    font-weight: 500;
    font-size: 17px;
    color: var(--nx-ink);
    text-align: left;
    cursor: pointer;
    transition: border-color 300ms ease;
  }
  .nx-select__trigger:hover,
  .nx-select__trigger.is-open {
    border-bottom-color: var(--nx-orange);
  }
  .nx-select__trigger:focus-visible {
    outline: 2px solid var(--nx-orange);
    outline-offset: 3px;
  }
  .nx-select__trigger.has-error {
    border-bottom: 2px solid var(--nx-ink);
  }

  .nx-select__value.is-placeholder {
    color: var(--nx-mute);
  }

  .nx-select__chevron {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    color: var(--nx-ink);
    transition: transform 300ms ease;
  }
  .nx-select__trigger.is-open .nx-select__chevron {
    transform: rotate(180deg);
  }

  .nx-select__panel {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    width: 100%;
    z-index: 30;
    margin: 0;
    padding: 6px 0;
    list-style: none;
    max-height: 320px;
    overflow-y: auto;
    background: var(--nx-cream);
    border: 1px solid rgba(23, 23, 23, 0.22);
    border-radius: 10px;
    box-shadow: 0 24px 40px -28px rgba(23, 23, 23, 0.45);
  }

  .nx-select-panel-enter-active,
  .nx-select-panel-leave-active {
    transition:
      opacity 220ms ease,
      transform 220ms ease;
  }
  .nx-select-panel-enter-from,
  .nx-select-panel-leave-to {
    opacity: 0;
    transform: translateY(-6px);
  }

  .nx-select__option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 46px;
    padding: 0 16px;
    font-family: var(--nx-font-body);
    font-weight: 500;
    font-size: 16px;
    color: var(--nx-ink);
    cursor: pointer;
    transition:
      background-color 200ms ease,
      padding-left 200ms ease;
  }
  .nx-select__option.is-active {
    background: var(--nx-tint);
    padding-left: 20px;
    outline: 2px solid var(--nx-orange);
    outline-offset: -2px;
  }
  .nx-select__option.is-selected {
    font-weight: 600;
  }

  .nx-select__check {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    color: var(--nx-orange);
  }

  .nx-select__error {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 0;
    font-size: 14px;
    color: var(--nx-orange);
  }
  .nx-select__error-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin-top: 2px;
    border-radius: 50%;
    border: 1.5px solid var(--nx-orange);
    font-size: 11px;
    font-weight: 700;
    line-height: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-select__label,
    .nx-select__trigger,
    .nx-select__chevron,
    .nx-select__option {
      transition: none;
    }
    .nx-select-panel-enter-active,
    .nx-select-panel-leave-active {
      transition: none;
    }
  }
</style>
