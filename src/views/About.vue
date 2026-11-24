<script setup>
import PageHero from '../components/shared/PageHero.vue'

defineOptions({ name: 'AboutPage' })
</script>

<template>
  <PageHero label="About me" title="I’m Helena Valença, based in Belo Horizonte." intro="My story starts with sewing, notebooks, and a preference for talking things through around a table." />
  <section class="office pad">
    <div class="wrap two">
      <div v-reveal class="office-photo">
        <img src="../assets/images/placeholder.svg" alt="">
        <b>Minas Gerais</b>
      </div>
      <div v-reveal>
        <span class="label">My story</span>
        <h2>Before the contracts, there were notebooks.</h2>
        <p>My mother wrote every sewing order in a blue notebook. Alongside the measurements, she recorded the fitting date and what the customer still needed to decide.</p>
        <p>In law school, I recognized the same need to keep a conversation organized and hold on to the details.</p>
        <p>Today I divide my time between family matters and contracts for independent professionals. I like reading through documents together and hearing which parts give people pause.</p>
        <p>At the end of each meeting, I return to that notebook habit and write down what we decided.</p>
      </div>
    </div>
  </section>
  <section class="pad paper">
    <div class="wrap">
      <div class="principles">
        <article v-reveal>
          <span aria-hidden="true">◇</span>
          <div>
            <h3>Time to listen</h3>
            <p>Before we open the documents, I want to hear your side of the story.</p>
          </div>
        </article>
        <article v-reveal>
          <span aria-hidden="true">◇</span>
          <div>
            <h3>Plain language</h3>
            <p>If a legal term is unclear, we stop to explain it.</p>
          </div>
        </article>
        <article v-reveal>
          <span aria-hidden="true">◇</span>
          <div>
            <h3>A written record</h3>
            <p>I end each conversation with a summary you can read at your own pace.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
  <section class="pad wrap">
    <div v-reveal class="intro-center">
      <span class="label">Tools</span>
      <h2>What I bring to the table</h2>
      <p>The materials depend on the matter. These are the ones I use most often.</p>
    </div>
    <div class="staff">
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Timeline</h3>
          <small>Organization</small>
          <p>A sheet for noting the facts in the order they happened.</p>
        </div>
      </article>
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Document folder</h3>
          <small>Preparation</small>
          <p>A place to keep the latest version of each document.</p>
        </div>
      </article>
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Question list</h3>
          <small>Consultation</small>
          <p>The questions you’d like to ask, including the ones that seem small.</p>
        </div>
      </article>
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Decision tracker</h3>
          <small>Planning</small>
          <p>An overview of what’s been decided and what’s still open.</p>
        </div>
      </article>
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Meeting summary</h3>
          <small>Follow-up</small>
          <p>A brief record to refer to after the meeting.</p>
        </div>
      </article>
    </div>
  </section>
</template>
