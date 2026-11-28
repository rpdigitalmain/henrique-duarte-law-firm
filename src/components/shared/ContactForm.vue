<script setup>
import { useContent } from '../../content'
import { ref } from 'vue'
import Button from '../ui/Button.vue'
import SelectInput from '../ui/SelectInput.vue'
import TextArea from '../ui/TextArea.vue'
import TextInput from '../ui/TextInput.vue'

const { contactForm } = useContent()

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
