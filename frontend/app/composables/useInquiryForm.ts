import { computed, nextTick, reactive, ref } from 'vue'
import {
  contactSchema,
  normalizeContactInput,
  toFieldErrors,
  type ContactFieldErrors,
  type ContactFieldName,
  type ContactFormValues,
  type ContactSubmitResult
} from '#shared/utils/contactSchema'

export type InquiryFormStatus = 'idle' | 'sending' | 'success' | 'submit-error'

const FIELD_ORDER: ContactFieldName[] = [
  'name',
  'email',
  'company',
  'projectType',
  'budget',
  'description'
]

function emptyValues(): ContactFormValues {
  return { name: '', email: '', company: '', projectType: '', budget: '', description: '', website: '' }
}

/**
 * Holds the Contact page's inquiry form state — shared by `NxContactForm.vue`.
 * Validates with the same `contactSchema` the server uses (never trusting
 * the client is still the server route's job; this just gives the user
 * fast, accessible feedback). Validates on submit first, then live as each
 * field is fixed, per the brief.
 */
export function useInquiryForm() {
  const values = reactive<ContactFormValues>(emptyValues())
  const errors = ref<ContactFieldErrors>({})
  const status = ref<InquiryFormStatus>('idle')
  const serverErrorMessage = ref('')
  const hasAttemptedSubmit = ref(false)
  const successEmail = ref('')

  const helperText = computed(() => {
    if (hasAttemptedSubmit.value && Object.keys(errors.value).length > 0) {
      return 'A few fields need attention before this can be sent.'
    }
    return 'Your details are only used to reply to your inquiry.'
  })

  const fieldRefs = new Map<ContactFieldName, HTMLElement>()
  function registerField(name: ContactFieldName, el: HTMLElement | null) {
    if (el) fieldRefs.set(name, el)
    else fieldRefs.delete(name)
  }

  function validate(): boolean {
    const parsed = contactSchema.safeParse(normalizeContactInput(values))
    errors.value = parsed.success ? {} : toFieldErrors(parsed.error)
    return parsed.success
  }

  function validateIfTouched() {
    if (hasAttemptedSubmit.value) validate()
  }

  function focusFirstInvalid() {
    for (const name of FIELD_ORDER) {
      if (errors.value[name]) {
        fieldRefs.get(name)?.focus()
        return
      }
    }
  }

  async function submit() {
    hasAttemptedSubmit.value = true
    serverErrorMessage.value = ''

    const isValid = validate()
    if (!isValid) {
      await nextTickFocus()
      return
    }

    status.value = 'sending'
    try {
      const result = await $fetch<ContactSubmitResult>('/api/contact', {
        method: 'POST',
        body: values
      })

      if (result.success) {
        successEmail.value = values.email
        status.value = 'success'
        return
      }

      if (result.fieldErrors) errors.value = result.fieldErrors
      serverErrorMessage.value = result.message
      status.value = 'submit-error'
      await nextTickFocus()
    } catch {
      serverErrorMessage.value =
        'Something went wrong and your message was not sent. Please try again, or message me on Telegram.'
      status.value = 'submit-error'
    }
  }

  async function nextTickFocus() {
    await nextTick()
    focusFirstInvalid()
  }

  function reset() {
    Object.assign(values, emptyValues())
    errors.value = {}
    status.value = 'idle'
    serverErrorMessage.value = ''
    hasAttemptedSubmit.value = false
    successEmail.value = ''
  }

  return {
    values,
    errors,
    status,
    serverErrorMessage,
    helperText,
    successEmail,
    registerField,
    validateIfTouched,
    submit,
    reset
  }
}
