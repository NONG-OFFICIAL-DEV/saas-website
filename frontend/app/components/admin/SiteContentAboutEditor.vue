<template>
  <div>
    <Alert v-if="error" variant="destructive" class="mb-4">
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>

    <InlineLoader v-if="loading" min-height="120px" />

    <section v-else class="editor-section">
      <h3 class="sub-heading sub-heading--first">Hero</h3>
      <div class="field-grid">
        <div class="field">
          <Label>Eyebrow tag</Label>
          <Input v-model="atr.hero_tag" />
        </div>
        <div class="field field--full">
          <Label>Heading</Label>
          <div class="field-pair">
            <Input v-model="atr.hero_heading_lead" placeholder="A developer who turns ideas into" />
            <Input v-model="atr.hero_heading_accent" placeholder="digital experiences. (shown in accent color)" />
          </div>
        </div>
        <div class="field field--full">
          <Label>Description</Label>
          <Textarea v-model="atr.hero_description" rows="2" />
        </div>
        <div class="field">
          <Label>Primary CTA label</Label>
          <Input v-model="atr.hero_cta_primary_label" />
        </div>
        <div class="field">
          <Label>Secondary CTA label</Label>
          <Input v-model="atr.hero_cta_secondary_label" />
        </div>
      </div>

      <h3 class="sub-heading">Services ("What I do")</h3>
      <div class="field-grid field-grid--thirds">
        <div class="field">
          <Label>Eyebrow tag</Label>
          <Input v-model="atr.services_tag" />
        </div>
        <div class="field">
          <Label>Title</Label>
          <Input v-model="atr.services_title" />
        </div>
        <div class="field">
          <Label>Intro</Label>
          <Input v-model="atr.services_intro" />
        </div>
      </div>
      <div v-for="(row, i) in atr.services_rows" :key="i" class="nested-card">
        <div class="field-grid">
          <div class="field">
            <Label>Title</Label>
            <Input v-model="row.title" />
          </div>
          <div class="field">
            <Label>Description</Label>
            <Input v-model="row.description" />
          </div>
        </div>
        <div v-for="(item, j) in row.items" :key="j" class="repeat-row repeat-row--skill">
          <Input v-model="row.items[j]" :placeholder="`Item ${j + 1}`" />
          <Button size="icon-sm" variant="ghost" @click="row.items.splice(j, 1)">
            <Icon name="mdi-close" size="16" />
          </Button>
        </div>
        <Button size="sm" variant="secondary" @click="row.items.push('')">
          <Icon name="mdi-plus" size="16" />
          Add item
        </Button>
      </div>
      <p class="hint">Rows are fixed at 3 (Web / Mobile &amp; Software / UI/UX Design) — only their text is editable here.</p>

      <h3 class="sub-heading">Approach ("How I build" — 3-step timeline)</h3>
      <div class="field-grid">
        <div class="field">
          <Label>Eyebrow tag</Label>
          <Input v-model="atr.approach_tag" />
        </div>
        <div class="field">
          <Label>Title</Label>
          <Input v-model="atr.approach_title" />
        </div>
      </div>
      <div v-for="(step, i) in atr.approach_steps" :key="i" class="nested-card">
        <div class="field-grid">
          <div class="field">
            <Label>Step {{ i + 1 }} title</Label>
            <Input v-model="step.title" />
          </div>
          <div class="field">
            <Label>Step {{ i + 1 }} description</Label>
            <Input v-model="step.description" />
          </div>
        </div>
      </div>
      <p class="hint">Steps are fixed at 3 (numbered 01/02/03 on the page) — only their text is editable here.</p>

      <h3 class="sub-heading">Personal Profile (all fields optional — hidden on the page when blank)</h3>
      <div class="field-grid">
        <div class="field">
          <Label>Photo URL</Label>
          <Input v-model="aboutData.profile_photo_url" />
        </div>
        <FileInput label="Upload photo" accept="image/*" :loading="uploadingPhoto" @change="handlePhotoUpload" />
        <div class="field">
          <Label>Name</Label>
          <Input v-model="atr.profile_name" />
        </div>
        <div class="field">
          <Label>Contact email</Label>
          <Input v-model="aboutData.email" />
        </div>
        <div class="field">
          <Label>Based in</Label>
          <Input v-model="atr.profile_based_in" placeholder="Phnom Penh, Cambodia" />
        </div>
        <div class="field">
          <Label>Working as</Label>
          <Input v-model="atr.profile_role" placeholder="Independent developer" />
        </div>
        <div class="field">
          <Label>Availability status</Label>
          <Input v-model="atr.profile_availability_status" placeholder="e.g. Open for new projects" />
        </div>
      </div>

      <h3 class="sub-heading">CTA</h3>
      <div class="field-grid">
        <div class="field field--full">
          <Label>Heading</Label>
          <div class="field-pair">
            <Input v-model="atr.cta_title_line1" placeholder="Have an idea?" />
            <Input v-model="atr.cta_title_line2" placeholder="Let's build it." />
          </div>
        </div>
        <div class="field field--full">
          <Label>Description</Label>
          <Textarea v-model="atr.cta_description" rows="2" />
        </div>
        <div class="field">
          <Label>Primary CTA label</Label>
          <Input v-model="atr.cta_primary_label" />
        </div>
        <div class="field">
          <Label>Secondary CTA label</Label>
          <Input v-model="atr.cta_secondary_label" />
        </div>
      </div>

      <div class="save-row">
        <Button :disabled="saving" @click="save">
          <Icon v-if="saving" name="mdi-loading" size="16" class="animate-spin" />
          Save
        </Button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Alert, AlertDescription } from '~/components/ui/alert'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { Textarea } from '~/components/ui/textarea'
import { getAboutForEdit, updateAboutForLocale, DATA_KEYS } from '~/services/cms/siteContent'
import { uploadProductMedia } from '~/services/cms/adminProducts'
import { FALLBACK_ABOUT } from '~/stores/siteContent'

const props = defineProps<{
  activeLocale: string
  locales: { code: string, label: string }[]
}>()

const notify = useNotif()
const loading = ref(true)
const saving = ref(false)
const uploadingPhoto = ref(false)
const error = ref<string | null>(null)

function splitFallback() {
  const dataKeys = DATA_KEYS.about ?? []
  const data: Record<string, any> = {}
  const content: Record<string, any> = {}
  for (const [k, v] of Object.entries(FALLBACK_ABOUT)) {
    if (k === 'id') continue
    ;(dataKeys.includes(k) ? data : content)[k] = v
  }
  return { data, content }
}
const FALLBACK = splitFallback()

function blankTr() {
  return {
    hero_tag: '',
    hero_heading_lead: '',
    hero_heading_accent: '',
    hero_description: '',
    hero_cta_primary_label: '',
    hero_cta_secondary_label: '',
    profile_name: '',
    profile_based_in: '',
    profile_role: '',
    profile_availability_status: '',
    services_tag: '',
    services_title: '',
    services_intro: '',
    services_rows: [] as { title: string, description: string, items: string[] }[],
    approach_tag: '',
    approach_title: '',
    approach_steps: [] as { title: string, description: string }[],
    cta_title_line1: '',
    cta_title_line2: '',
    cta_description: '',
    cta_primary_label: '',
    cta_secondary_label: ''
  }
}

const aboutData = reactive<Record<string, any>>({
  email: '',
  profile_photo_url: '',
  ...FALLBACK.data
})
const translationsByLocale = reactive<Record<string, ReturnType<typeof blankTr>>>(
  Object.fromEntries(props.locales.map((l) => [l.code, l.code === 'en' ? { ...blankTr(), ...FALLBACK.content } : blankTr()]))
)
const atr = computed(() => translationsByLocale[props.activeLocale]!)

onMounted(async () => {
  loading.value = true
  error.value = null
  try {
    const about = await getAboutForEdit()
    if (about) {
      Object.assign(aboutData, about.data)
      for (const loc of props.locales) {
        const found = about.translations.find((t) => t.locale === loc.code)
        const base = loc.code === 'en' ? { ...blankTr(), ...FALLBACK.content } : blankTr()
        translationsByLocale[loc.code] = found ? { ...base, ...found } : base
      }
    }
  } catch (err: any) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})

async function handlePhotoUpload(e: Event) {
  const file = (e.target as HTMLInputElement)?.files?.[0]
  if (!file) return
  uploadingPhoto.value = true
  try {
    aboutData.profile_photo_url = await uploadProductMedia(file)
  } catch (err: any) {
    notify(err.message || 'Failed to upload photo', { type: 'error' })
  } finally {
    uploadingPhoto.value = false
  }
}

async function save() {
  saving.value = true
  error.value = null
  try {
    await updateAboutForLocale(aboutData, atr.value, props.activeLocale)
    notify('About page saved', { type: 'success' })
  } catch (err: any) {
    notify(err.message || 'Failed to save About page', { type: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.editor-section {
  padding: 24px;
  border: 1px solid color-mix(in srgb, var(--foreground) 8%, transparent);
  border-radius: var(--radius-lg);
  background: color-mix(in srgb, var(--card) 60%, transparent);
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.field-grid--thirds {
  grid-template-columns: repeat(3, 1fr);
}
.field--full {
  grid-column: 1 / -1;
}
.field--half {
  grid-column: span 2;
}
@media (max-width: 640px) {
  .field-grid,
  .field-grid--thirds {
    grid-template-columns: 1fr;
  }
  .field--half {
    grid-column: 1 / -1;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
@media (max-width: 640px) {
  .field-pair {
    grid-template-columns: 1fr;
  }
}

.sub-heading {
  font-size: 0.9rem;
  font-weight: 800;
  margin: 24px 0 12px;
}
.sub-heading--first {
  margin-top: 0;
}
.hint {
  font-size: 0.8rem;
  color: color-mix(in srgb, var(--foreground) 55%, transparent);
  margin: 0 0 12px;
}

.repeat-row {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 8px;
  align-items: center;
  margin-bottom: 6px;
}
.repeat-row--skill {
  grid-template-columns: 1fr auto;
}
@media (max-width: 640px) {
  .repeat-row,
  .repeat-row--skill {
    grid-template-columns: 1fr;
  }
}

.nested-card {
  padding: 14px 16px;
  border: 1px solid color-mix(in srgb, var(--foreground) 7%, transparent);
  border-radius: var(--radius-sm);
  margin-bottom: 10px;
}

.save-row {
  margin-top: 24px;
}
</style>
