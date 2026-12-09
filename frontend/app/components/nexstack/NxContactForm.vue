<template>
  <div class="nx-contact-form">
    <NxFormSuccess v-if="status === 'success'" :email="successEmail" @reset="reset" />

    <form v-else novalidate @submit.prevent="submit">
      <h2 class="nx-contact-form__title">{{ t('contact.form.title') }}</h2>

      <!-- Honeypot — visually hidden from real visitors (not display:none,
           which some bots detect and skip), never focusable, excluded from
           autofill. A bot that blindly fills every field usually fills
           this one too; server/api/contact.post.ts checks it. -->
      <div class="nx-contact-form__honeypot" aria-hidden="true">
        <label for="nx-contact-website">{{ t('contact.form.honeypot_label') }}</label>
        <input
          id="nx-contact-website"
          v-model="values.website"
          type="text"
          name="website"
          tabindex="-1"
          autocomplete="off"
        />
      </div>

      <div class="nx-contact-form__fields">
        <NxFormField
          id="nx-contact-name"
          v-model="values.name"
          :label="t('contact.form.name_label')"
          required
          autocomplete="name"
          :error="errors.name && t(errors.name)"
          @blur="validateIfTouched"
          @register="(el) => registerField('name', el)"
        />

        <NxFormField
          id="nx-contact-email"
          v-model="values.email"
          :label="t('contact.form.email_label')"
          type="email"
          required
          autocomplete="email"
          :error="errors.email && t(errors.email)"
          @blur="validateIfTouched"
          @register="(el) => registerField('email', el)"
        />

        <NxFormField
          id="nx-contact-company"
          v-model="values.company"
          :label="t('contact.form.company_label')"
          optional
          autocomplete="organization"
          :error="errors.company && t(errors.company)"
          @blur="validateIfTouched"
          @register="(el) => registerField('company', el)"
        />

        <div class="nx-contact-form__row">
          <NxSelect
            id="nx-contact-project-type"
            v-model="values.projectType"
            :label="t('contact.form.project_type_label')"
            name="projectType"
            required
            :placeholder="t('contact.form.project_type_placeholder')"
            :options="translatedProjectTypes"
            :error="errors.projectType && t(errors.projectType)"
            @blur="validateIfTouched"
            @register="(el) => registerField('projectType', el)"
          />

          <NxFormField
            id="nx-contact-budget"
            v-model="values.budget"
            :label="t('contact.form.budget_label')"
            optional
            :placeholder="t('contact.form.budget_placeholder')"
            :error="errors.budget && t(errors.budget)"
            @blur="validateIfTouched"
            @register="(el) => registerField('budget', el)"
          />
        </div>

        <NxFormField
          id="nx-contact-description"
          v-model="values.description"
          :label="t('contact.form.description_label')"
          type="textarea"
          required
          :rows="5"
          :error="errors.description && t(errors.description)"
          @blur="validateIfTouched"
          @register="(el) => registerField('description', el)"
        />
      </div>

      <p v-if="status === 'submit-error'" class="nx-contact-form__server-error" role="alert">
        <span class="nx-contact-form__server-error-icon" aria-hidden="true">!</span>
        {{ t(serverErrorMessage) }}
      </p>

      <div class="nx-contact-form__submit-row">
        <button
          type="submit"
          class="nx-btn nx-btn--primary nx-contact-form__submit"
          :disabled="status === 'sending'"
          :aria-disabled="status === 'sending'"
        >
          {{ status === 'sending' ? t('contact.form.submit_sending') : t('contact.form.submit_cta') }}
        </button>
        <p class="nx-contact-form__helper">{{ t(helperText) }}</p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { projectTypes } from '#shared/utils/contactSchema'

  const { t } = useI18n()
  const { values, errors, status, serverErrorMessage, helperText, successEmail, registerField, validateIfTouched, submit, reset } =
    useInquiryForm()

  // `projectTypes[].label` is an i18n key (see contactSchema.ts) — translate
  // here before handing options to NxSelect, which just renders whatever
  // label string it's given.
  const translatedProjectTypes = computed(() =>
    projectTypes.map((option) => ({ value: option.value, label: t(option.label) }))
  )
</script>

<style scoped>
  .nx-contact-form__title {
    font-size: clamp(1.5rem, 3vw, 2.25rem);
    margin: 0 0 32px;
  }

  .nx-contact-form__honeypot {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
  }

  .nx-contact-form__fields {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .nx-contact-form__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }

  .nx-contact-form__server-error {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin: 28px 0 0;
    font-size: 15px;
    color: var(--nx-orange);
  }
  .nx-contact-form__server-error-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin-top: 1px;
    border-radius: 50%;
    border: 1.5px solid var(--nx-orange);
    font-size: 12px;
    font-weight: 700;
  }

  .nx-contact-form__submit-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 32px;
  }

  .nx-contact-form__submit {
    min-height: 54px;
    border: none;
  }
  .nx-contact-form__submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  .nx-contact-form__helper {
    margin: 0;
    font-size: 14px;
    color: var(--nx-mute);
  }

  @media (max-width: 640px) {
    .nx-contact-form__row {
      grid-template-columns: 1fr;
    }
  }
</style>
