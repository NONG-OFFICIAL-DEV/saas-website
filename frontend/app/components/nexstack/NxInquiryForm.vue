<template>
  <div v-if="submitted" class="nx-inquiry-form__success" role="status">
    <h3 class="nx-inquiry-form__success-title">{{ t('solutions.inquiry.success_title') }}</h3>
    <p>
      {{ t('solutions.inquiry.success_message', { email: form.email }) }}
      <!-- TODO: replace this client-side-only success state once the real
           inquiry endpoint exists — see onSubmit() below. -->
    </p>
  </div>

  <form v-else class="nx-inquiry-form" novalidate @submit.prevent="onSubmit">
    <div class="nx-inquiry-form__field">
      <label for="nx-inquiry-name">{{ t('solutions.inquiry.label_name') }}</label>
      <input
        id="nx-inquiry-name"
        v-model="form.name"
        type="text"
        name="name"
        required
        autocomplete="name"
      />
      <p v-if="errors.name" class="nx-inquiry-form__error">{{ errors.name }}</p>
    </div>

    <div class="nx-inquiry-form__field">
      <label for="nx-inquiry-email">{{ t('solutions.inquiry.label_email') }}</label>
      <input
        id="nx-inquiry-email"
        v-model="form.email"
        type="email"
        name="email"
        required
        autocomplete="email"
      />
      <p v-if="errors.email" class="nx-inquiry-form__error">{{ errors.email }}</p>
    </div>

    <NxSelect
      id="nx-inquiry-need"
      v-model="form.need"
      :label="t('solutions.inquiry.label_need')"
      name="need"
      required
      :placeholder="t('solutions.inquiry.placeholder_need')"
      :options="needOptions"
      :error="errors.need"
    />

    <div class="nx-inquiry-form__field">
      <label for="nx-inquiry-message">{{ t('solutions.inquiry.label_message') }}</label>
      <textarea
        id="nx-inquiry-message"
        v-model="form.message"
        name="message"
        rows="4"
        required
      />
      <p v-if="errors.message" class="nx-inquiry-form__error">{{ errors.message }}</p>
    </div>

    <button type="submit" class="nx-btn nx-btn--primary nx-inquiry-form__submit">
      {{ t('solutions.inquiry.submit_label') }}
      <NxArrowIcon />
    </button>
  </form>
</template>

<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { services } from '~/config/services'

  const { t } = useI18n()

  const form = reactive({ name: '', email: '', need: '', message: '' })
  const errors = reactive({ name: '', email: '', need: '', message: '' })
  const submitted = ref(false)

  const needOptions = computed(() => [
    ...services.map((service) => t(service.name)),
    t('solutions.inquiry.need_option_other')
  ])

  function validate() {
    errors.name = form.name.trim() ? '' : t('solutions.inquiry.error_name')
    errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? ''
      : t('solutions.inquiry.error_email')
    errors.need = form.need ? '' : t('solutions.inquiry.error_need')
    errors.message = form.message.trim() ? '' : t('solutions.inquiry.error_message')
    return !errors.name && !errors.email && !errors.need && !errors.message
  }

  function onSubmit() {
    if (!validate()) return

    // TODO: there is no real inquiry endpoint yet — POST `form` to it here
    // once one exists. For now this only validates client-side and shows
    // the success state below; nothing is actually sent anywhere.
    submitted.value = true
  }
</script>

<style scoped>
  .nx-inquiry-form {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .nx-inquiry-form__field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nx-inquiry-form__field label {
    font-family: var(--nx-font-mono);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--nx-mute);
  }

  .nx-inquiry-form__field input,
  .nx-inquiry-form__field textarea {
    width: 100%;
    background: none;
    border: none;
    border-bottom: 1.5px solid var(--nx-line);
    padding: 10px 2px;
    font-family: var(--nx-font-body);
    font-size: 16px;
    color: var(--nx-ink);
    min-height: 44px;
    transition: border-color 200ms ease;
  }
  .nx-inquiry-form__field textarea {
    resize: vertical;
    min-height: 96px;
  }
  .nx-inquiry-form__field input:focus,
  .nx-inquiry-form__field textarea:focus {
    outline: none;
    border-color: var(--nx-orange);
  }

  .nx-inquiry-form__error {
    margin: 0;
    font-size: 13px;
    color: var(--nx-orange);
  }

  .nx-inquiry-form__submit {
    align-self: flex-start;
    border: none;
    margin-top: 8px;
  }

  .nx-inquiry-form__success {
    border: 1px solid var(--nx-line);
    border-radius: 12px;
    padding: 32px;
  }
  .nx-inquiry-form__success-title {
    margin: 0 0 10px;
    font-size: 22px;
    color: var(--nx-orange);
  }
</style>
