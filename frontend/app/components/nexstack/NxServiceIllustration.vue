<template>
  <svg
    v-if="kind === 'web'"
    viewBox="0 0 220 80"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
  >
    <rect x="4" y="4" width="212" height="72" rx="4" />
    <line x1="4" y1="20" x2="216" y2="20" />
    <circle cx="13" cy="12" r="2" fill="currentColor" stroke="none" />
    <circle cx="21" cy="12" r="2" fill="currentColor" stroke="none" />
    <circle cx="29" cy="12" r="2" fill="currentColor" stroke="none" />
    <line x1="16" y1="34" x2="110" y2="34" stroke-width="2" />
    <line x1="16" y1="44" x2="80" y2="44" />
    <rect x="16" y="56" width="36" height="12" rx="2" stroke="var(--nx-orange)" fill="none" />
    <rect x="140" y="30" width="24" height="24" rx="2" />
    <rect x="168" y="30" width="24" height="24" rx="2" />
    <rect x="196" y="30" width="16" height="24" rx="2" />
  </svg>

  <svg
    v-else-if="kind === 'software'"
    viewBox="0 0 220 80"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
  >
    <line x1="110" y1="40" x2="40" y2="14" />
    <line x1="110" y1="40" x2="180" y2="14" />
    <line x1="110" y1="40" x2="40" y2="66" />
    <line x1="110" y1="40" x2="180" y2="66" />
    <circle cx="110" cy="40" r="16" />
    <text x="110" y="43" font-size="7" text-anchor="middle" stroke="none" fill="currentColor">CORE</text>
    <circle cx="40" cy="14" r="10" />
    <text x="40" y="17" font-size="6" text-anchor="middle" stroke="none" fill="currentColor">CRM</text>
    <circle cx="180" cy="14" r="10" />
    <text x="180" y="17" font-size="6" text-anchor="middle" stroke="none" fill="currentColor">ERP</text>
    <circle cx="40" cy="66" r="10" />
    <text x="40" y="69" font-size="6" text-anchor="middle" stroke="none" fill="currentColor">POS</text>
    <circle cx="180" cy="66" r="10" stroke="var(--nx-orange)" />
    <text x="180" y="69" font-size="6" text-anchor="middle" stroke="none" fill="var(--nx-orange)">BOOK</text>
  </svg>

  <svg
    v-else-if="kind === 'mobile'"
    viewBox="0 0 220 80"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
  >
    <rect x="70" y="4" width="60" height="76" rx="8" />
    <line x1="88" y1="14" x2="112" y2="14" />
    <rect x="4" y="14" width="56" height="60" rx="8" stroke="var(--nx-orange)" />
    <line x1="20" y1="22" x2="44" y2="22" stroke="var(--nx-orange)" />
  </svg>

  <svg
    v-else-if="kind === 'design'"
    viewBox="0 0 220 80"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
  >
    <rect x="6" y="18" width="52" height="44" rx="3" />
    <line x1="14" y1="28" x2="50" y2="28" />
    <line x1="14" y1="36" x2="36" y2="36" />
    <rect x="84" y="6" width="40" height="68" rx="6" />
    <line x1="94" y1="18" x2="114" y2="18" />
    <rect x="152" y="22" width="62" height="36" rx="3" />
    <line x1="160" y1="32" x2="200" y2="32" />
    <line x1="160" y1="40" x2="184" y2="40" />
    <path d="M58 40 L84 30" stroke="var(--nx-orange)" stroke-dasharray="3 4" />
    <path d="M124 40 L152 40" stroke="var(--nx-orange)" stroke-dasharray="3 4" />
  </svg>

  <svg
    v-else-if="kind === 'cloud'"
    viewBox="0 0 220 80"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
  >
    <rect x="4" y="32" width="46" height="20" rx="3" />
    <text x="27" y="45" font-size="6.5" text-anchor="middle" stroke="none" fill="currentColor">COMMIT</text>
    <path d="M50 42 L68 42" />
    <rect x="68" y="32" width="42" height="20" rx="3" />
    <text x="89" y="45" font-size="6.5" text-anchor="middle" stroke="none" fill="currentColor">BUILD</text>
    <path d="M110 42 L128 42" />
    <rect x="128" y="32" width="38" height="20" rx="3" />
    <text x="147" y="45" font-size="6.5" text-anchor="middle" stroke="none" fill="currentColor">TEST</text>
    <path d="M166 42 L184 42" />
    <rect x="184" y="32" width="32" height="20" rx="3" fill="var(--nx-orange)" stroke="var(--nx-orange)" />
    <text x="200" y="45" font-size="6.5" text-anchor="middle" stroke="none" fill="var(--nx-cream)">DEPLOY</text>
  </svg>

  <svg
    v-else
    viewBox="0 0 220 80"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
  >
    <rect x="8" y="22" width="60" height="36" rx="3" />
    <text x="38" y="43" font-size="7" text-anchor="middle" stroke="none" fill="currentColor">POST</text>
    <rect x="152" y="22" width="60" height="36" rx="3" />
    <text x="182" y="37" font-size="6.5" text-anchor="middle" stroke="none" fill="currentColor">API</text>
    <path d="M68 32 L152 32" stroke="var(--nx-orange)" marker-end="url(#nx-arrow)" />
    <path d="M152 48 L68 48" stroke-dasharray="3 4" />
    <text x="110" y="62" font-size="6.5" text-anchor="middle" stroke="none" fill="currentColor">200 OK</text>
    <defs>
      <marker id="nx-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="var(--nx-orange)" stroke="none" />
      </marker>
    </defs>
  </svg>
</template>

<script setup lang="ts">
  defineProps<{ kind: 'web' | 'software' | 'mobile' | 'design' | 'cloud' | 'api' }>()
</script>
