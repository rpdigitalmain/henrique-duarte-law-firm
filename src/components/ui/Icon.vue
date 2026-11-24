<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {
  faCheck, faChevronDown, faComments, faDiamond, faFileLines,
  faListCheck, faPhone, faScaleBalanced,
} from '@fortawesome/free-solid-svg-icons'

defineOptions({ name: 'UiIcon' })
defineProps({ name: { type: String, required: true } })

const icons = {
  check: faCheck,
  expand: faChevronDown,
  conversation: faComments,
  principle: faDiamond,
  document: faFileLines,
  steps: faListCheck,
  phone: faPhone,
  service: faScaleBalanced,
  whatsapp: faWhatsapp,
}
</script>

<template>
  <FontAwesomeIcon :icon="icons[name]" aria-hidden="true" />
</template>
