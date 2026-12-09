<template>
  <div class="nx-field">
    <label :for="id" class="nx-mono nx-field__label" :class="{ 'has-error': error }">
      {{ label }}<span v-if="optional"> ({{ t('contact.form.optional_suffix') }})</span>
    </label>

    <textarea
      v-if="type === 'textarea'"
      :id="id"
      :value="modelValue"
      class="nx-field__control"
      :class="{ 'has-error': error }"
      :rows="rows"
      :required="required"
      :aria-required="required"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${id}-error` : undefined"
      :placeholder="placeholder"
      :ref="(el) => $emit('register', el as HTMLElement | null)"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      @blur="$emit('blur')"
    />

    <input
      v-else
      :id="id"
      :type="type"
      :value="modelValue"
      class="nx-field__control"
      :class="{ 'has-error': error }"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :required="required"
      :aria-required="required"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${id}-error` : undefined"
      :ref="(el) => $emit('register', el as HTMLElement | null)"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @blur="$emit('blur')"
    />

    <p v-if="error" :id="`${id}-error`" role="alert" class="nx-field__error">
      <span class="nx-field__error-icon" aria-hidden="true">!</span>{{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{
    id: string
    label: string
    modelValue: string
    type?: 'text' | 'email' | 'textarea'
    required?: boolean
    optional?: boolean
    autocomplete?: string
    placeholder?: string
    rows?: number
    error?: string
  }>()

  defineEmits<{
    'update:modelValue': [value: string]
    blur: []
    register: [el: HTMLElement | null]
  }>()
</script>

<style scoped>
  .nx-field {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .nx-field__label {
    transition: color 250ms ease;
  }
  .nx-field__label.has-error {
    color: var(--nx-orange);
  }

  .nx-field__control {
    width: 100%;
    background: none;
    border: none;
    border-bottom: 1.5px solid color-mix(in srgb, var(--nx-ink) 40%, transparent);
    border-radius: 0;
    padding: 10px 2px;
    font-family: var(--nx-font-body);
    font-size: 16px;
    color: var(--nx-ink);
    min-height: 44px;
    transition:
      border-color 300ms ease,
      box-shadow 300ms ease;
  }
  .nx-field__control::placeholder {
    color: var(--nx-mute);
  }
  .nx-field__control:focus {
    outline: none;
    border-bottom-color: var(--nx-orange);
    box-shadow: 0 3px 0 -1px color-mix(in srgb, var(--nx-orange) 35%, transparent);
  }
  .nx-field__control:focus-visible {
    outline: 2px solid var(--nx-orange);
    outline-offset: 4px;
  }
  .nx-field__control.has-error {
    border-bottom: 2px solid var(--nx-ink);
  }

  textarea.nx-field__control {
    resize: vertical;
    min-height: 130px;
  }

  .nx-field__error {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 0;
    font-size: 14px;
    color: var(--nx-orange);
  }
  .nx-field__error-icon {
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
    .nx-field__label,
    .nx-field__control {
      transition: none;
    }
  }
</style>
