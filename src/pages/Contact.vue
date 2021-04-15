<template>
  <section class="content contact">
    <article class="row">
      <h2><span>Contact</span></h2>

      <form class="form" name="contactFormVue"  data-netlify="true" data-netlify-honeypot="bot-field" @submit.prevent="handleSubmit" >
        <input type="hidden" name="subject" />
        <input type="hidden" name="form-name" value="contactFormVue" />
        <p>
          <label class="label">Votre Email:</label><br>
          <input type="email" name="email" class="input" required v-model="emailAdress" maxlength="50" />
        </p>

        <p>
          <label class="label">Votre Message:</label><br>
          <textarea name="message" cols="50" rows="15" class="input" required  v-model="emailMessage"></textarea>
        </p>
        <p class="center">
          <button type="submit" class="large button full">Envoyer</button>
        </p>
      </form>
    </article>
  </section>
</template>

<style lang="scss">
@import "./src/assets/sass/components/_contact";
</style>

<script>
export default {
  name: 'Contact',
  data () {
    return {
      formData: {},
      emailAdress : "",
      emailMessage : ""
    }
  },
  methods: {
    handleSubmit () {
      document.getElementById("contactFormAdress").value = this.emailAdress;
      document.getElementById("contactFormMsg").value = this.emailMessage;
      document.getElementById("contactFormHTML").submit();
      this.$router.push('/contact-ok')
    }
  }
}
</script>