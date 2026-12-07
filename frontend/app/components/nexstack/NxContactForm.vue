<template>
  <div class="nx-contact-form">
    <NxFormSuccess v-if="status === 'success'" :email="successEmail" @reset="reset" />

    <form v-else novalidate @submit.prevent="submit">
      <h2 class="nx-contact-form__title">Tell me about your project.</h2>

      <!-- Honeypot — visually hidden from real visitors (not display:none,
           which some bots detect and skip), never focusable, excluded from
           autofill. A bot that blindly fills every field usually fills
           this one too; server/api/contact.post.ts checks it. -->
      <div class="nx-contact-form__honeypot" aria-hidden="true">
        <label for="nx-contact-website">Website</label>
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
          label="Full name"
          required
          autocomplete="name"
          :error="errors.name"
          @blur="validateIfTouched"
          @register="(el) => registerField('name', el)"
        />

        <NxFormField
          id="nx-contact-email"
          v-model="values.email"
          label="Email address"
          type="email"
          required
          autocomplete="email"
          :error="errors.email"
          @blur="validateIfTouched"
          @register="(el) => registerField('email', el)"
        />

        <NxFormField
          id="nx-contact-company"
          v-model="values.company"
          label="Company / business name"
          optional
          autocomplete="organization"
          :error="errors.company"
          @blur="validateIfTouched"
          @register="(el) => registerField('company', el)"
        />

        <div class="nx-contact-form__row">
          <NxSelect
            id="nx-contact-project-type"
            v-model="values.projectType"
            label="Project type"
            name="projectType"
            required
            placeholder="Select a type"
            :options="projectTypes"
            :error="errors.projectType"
            @blur="validateIfTouched"
            @register="(el) => registerField('projectType', el)"
          />

          <NxFormField
            id="nx-contact-budget"
            v-model="values.budget"
            label="Estimated budget"
            optional
            placeholder="e.g. $[amount]"
            :error="errors.budget"
            @blur="validateIfTouched"
            @register="(el) => registerField('budget', el)"
          />
        </div>

        <NxFormField
          id="nx-contact-description"
          v-model="values.description"
          label="Project description"
          type="textarea"
          required
          :rows="5"
          :error="errors.description"
          @blur="validateIfTouched"
          @register="(el) => registerField('description', el)"
        />
      </div>

      <p v-if="status === 'submit-error'" class="nx-contact-form__server-error" role="alert">
        <span class="nx-contact-form__server-error-icon" aria-hidden="true">!</span>
        {{ serverErrorMessage }}
      </p>

      <div class="nx-contact-form__submit-row">
        <button
          type="submit"
          class="nx-btn nx-btn--primary nx-contact-form__submit"
          :disabled="status === 'sending'"
          :aria-disabled="status === 'sending'"
        >
          {{ status === 'sending' ? 'Sending…' : 'Send Inquiry →' }}
        </button>
        <p class="nx-contact-form__helper">{{ helperText }}</p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
  import { projectTypes } from '#shared/utils/contactSchema'

  const { values, errors, status, serverErrorMessage, helperText, successEmail, registerField, validateIfTouched, submit, reset } =
    useInquiryForm()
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
