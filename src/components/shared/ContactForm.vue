<template>
  <form @submit.prevent>
    <h3>Contact request</h3>
    <p>Choose the topic that best fits your question.</p>
    <div class="fields">
      <input required name="name" aria-label="Name" placeholder="Name">
      <input required name="phone" type="tel" aria-label="Phone" placeholder="Phone">
      <select name="topic" required aria-label="Topic">
        <option value="">Topic</option>
        <option>Family and parenting arrangements</option>
        <option>Contracts and agreements</option>
      </select>
      <textarea name="message" aria-label="Message" placeholder="Message">
      </textarea>
    </div>
    <button type="button" disabled>Send</button>
    <small>Demo form. Submission is disabled.</small>
  </form>
</template>
