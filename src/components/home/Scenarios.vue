<script setup>
defineOptions({ name: 'HomeScenarios' })

const groups = [
  [
    { label: 'Parenting arrangements', title: 'School holidays', description: 'How can we split the school holidays when our work schedules change?' },
    { label: 'Service agreements', title: 'Project scope', description: 'My client asked for an extra deliverable. How should we document the change?' },
    { label: 'Contract', title: 'Before signing', description: 'I received two versions of the document. Where should I start comparing them?' },
  ],
  [
    { label: 'Family logistics', title: 'Weekly schedule', description: 'We moved to a new neighborhood and need to rethink when we pick up the children.' },
    { label: 'Negotiation', title: 'Payment dates', description: 'Can I suggest a different payment schedule and keep a record of the response?' },
  ],
]
</script>

<template>
  <section class="reviews">
    <div v-reveal class="heading">
      <span class="label">Example scenarios</span>
      <h2>Questions that come up in everyday life</h2>
    </div>
    <div v-for="group in groups" :key="group[0].title" v-reveal class="belt">
      <div class="track">
        <div v-for="strip in 2" :key="strip" class="strip" :aria-hidden="strip === 2 ? true : undefined">
          <article
            v-for="(card, index) in [...group, ...group]"
            :key="index"
            class="review"
            :aria-hidden="index >= group.length ? true : undefined"
          >
            <small>{{ card.label }}</small>
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
