<script setup>
import { RouterLink } from 'vue-router'
import Hero from '../components/home/Hero.vue'
import Scenarios from '../components/home/Scenarios.vue'
import ContactSection from '../components/shared/ContactSection.vue'
import { services } from '../data/services'

defineOptions({ name: 'HomePage' })
</script>

<template>
  <Hero />
  <section class="features pad">
    <div class="wrap feature-list">
      <article v-reveal>
        <i>◎</i>
        <div>
          <h3>Direct communication</h3>
          <p>You’ll speak with me from the first meeting through follow-up.</p>
        </div>
      </article>
      <article v-reveal>
        <i>◇</i>
        <div>
          <h3>Read through documents together</h3>
          <p>We lay the document on the table and go over the parts you have questions about.</p>
        </div>
      </article>
      <article v-reveal>
        <i>☏</i>
        <div>
          <h3>Next steps in writing</h3>
          <p>You’ll leave with a summary of what we discussed and what still needs attention.</p>
        </div>
      </article>
    </div>
  </section>
  <section class="office pad paper" id="about">
    <div class="wrap two">
      <div v-reveal class="office-photo">
        <img src="../assets/images/placeholder.svg" alt="">
        <b>Belo Horizonte</b>
      </div>
      <div v-reveal>
        <span class="label">About me</span>
        <h2>I learned to start by listening.</h2>
        <p>I’m Helena Valença, a lawyer from Minas Gerais. I grew up around the notebooks my mother used to track her sewing orders.</p>
        <p>That’s where I saw how much it helps to write down what people agree on. I bring that habit to my consultations today.</p>
        <p>I mainly work on family matters and contracts for small businesses.</p>
      </div>
    </div>
  </section>
  <section class="partners pad wrap">
    <div v-reveal class="heading">
      <span class="label">My background</span>
      <h2>Three chapters in my career</h2>
      <p>A few choices along the way shaped how I work today.</p>
    </div>
    <div class="partner-grid">
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>The sewing notebook</h3>
          <small>Early influences</small>
          <p>Watching my mother manage her orders taught me the value of a clear agreement.</p>
        </div>
      </article>
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Learning to listen</h3>
          <small>Education</small>
          <p>In law school, I especially enjoyed listening to people’s accounts and putting the facts in order.</p>
        </div>
      </article>
      <article v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <div>
          <h3>Opening my own practice</h3>
          <small>Today</small>
          <p>I set aside time to review documents with the people who need to make a decision.</p>
        </div>
      </article>
    </div>
  </section>
  <section class="areas pad paper" id="services">
    <div class="wrap">
      <span class="label">Services</span>
      <h2>How I can help</h2>
      <p>I work on family matters, contracts, and preparing agreements.</p>
      <div class="area-grid">
        <template v-for="{ category, items } in services" :key="category">
          <article v-for="{ title, description } in items" :key="title" v-reveal>
            <i aria-hidden="true">?</i>
            <div>
              <small>{{ category }}</small>
              <h3>{{ title }}</h3>
              <p>{{ description }}</p>
              <RouterLink to="/#contact">Learn more</RouterLink>
            </div>
          </article>
        </template>
      </div>
    </div>
  </section>
  <section class="stats pad">
    <div class="wrap two">
      <div v-reveal>
        <span class="label">Consultations</span>
        <h2>How I work</h2>
        <dl>
          <div>
            <dt>point of contact</dt>
            <dd>1</dd>
          </div>
          <div>
            <dt>consultation formats</dt>
            <dd>2</dd>
          </div>
          <div>
            <dt>practice areas</dt>
            <dd>3</dd>
          </div>
        </dl>
      </div>
      <img v-reveal src="../assets/images/placeholder.svg" alt="">
    </div>
  </section>
  <section class="steps pad paper">
    <div class="wrap two">
      <div v-reveal>
        <span class="label">What to expect</span>
        <h2>From your first question to a plan</h2>
        <p>Every matter moves at its own pace. These are the steps I usually suggest.</p>
        <ol>
          <li>
            <h3>Listen</h3>
            <p>Tell me what happened and what you’d like to resolve.</p>
          </li>
          <li>
            <h3>Organize</h3>
            <p>We sort through the documents and put together a timeline.</p>
          </li>
          <li>
            <h3>Evaluate</h3>
            <p>We discuss your options and what each one would mean for you.</p>
          </li>
          <li>
            <h3>Agree</h3>
            <p>We put the scope of work, fees, and next steps in writing.</p>
          </li>
          <li>
            <h3>Follow up</h3>
            <p>When something changes, I explain what it means and what needs your attention.</p>
          </li>
        </ol>
      </div>
      <img v-reveal src="../assets/images/placeholder.svg" alt="">
    </div>
  </section>
  <section class="team wrap" id="tools">
    <span class="label">In practice</span>
    <h2>What we use during consultations</h2>
    <p class="team-intro">These simple tools help us keep track of what matters between meetings.</p>
    <div class="people">
      <figure v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <figcaption>
          Timeline
          <small>Organization</small>
        </figcaption>
      </figure>
      <figure v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <figcaption>
          Document folder
          <small>Preparation</small>
        </figcaption>
      </figure>
      <figure v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <figcaption>
          Question list
          <small>Consultation</small>
        </figcaption>
      </figure>
      <figure v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <figcaption>
          Decision tracker
          <small>Planning</small>
        </figcaption>
      </figure>
      <figure v-reveal>
        <img src="../assets/images/placeholder.svg" alt="">
        <figcaption>
          Meeting summary
          <small>Follow-up</small>
        </figcaption>
      </figure>
    </div>
  </section>
  <Scenarios />
  <ContactSection />
</template>
