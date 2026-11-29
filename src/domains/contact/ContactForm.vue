<script setup>
import { ref } from 'vue'
import { contactForm } from './content'
import Button from '../../shared/ui/Button.vue'
import SelectInput from '../../shared/ui/SelectInput.vue'
import TextArea from '../../shared/ui/TextArea.vue'
import TextInput from '../../shared/ui/TextInput.vue'

const topic = ref('')
</script>

<template>
  <form autocomplete="off" @submit.prevent>
    <h3>{{ contactForm.title }}</h3>
    <p>{{ contactForm.description }}</p>
    <div class="fields">
      <TextInput required name="name" :aria-label="contactForm.name" :placeholder="contactForm.name" />
      <TextInput required name="phone" type="tel" :aria-label="contactForm.phone" :placeholder="contactForm.phone" />
      <SelectInput v-model="topic" name="topic" required :aria-label="contactForm.topic">
        <option value="">{{ contactForm.topic }}</option>
        <option v-for="option in contactForm.topics" :key="option">{{ option }}</option>
      </SelectInput>
      <TextArea name="message" :aria-label="contactForm.message" :placeholder="contactForm.message" />
    </div>
    <Button disabled>{{ contactForm.submit }}</Button>
    <small>{{ contactForm.demoNote }}</small>
  </form>
</template>
