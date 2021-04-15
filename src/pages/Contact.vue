<template>
  <section class="content contact">
    <article class="row">
      <h2><span>Contact</span></h2>

      <form class="form" name="contactForm" method="post" data-netlify="true" data-netlify-honeypot="bot-field"  @submit.prevent="handleSubmit">
        <input type="hidden" name="subject" />
        <input type="hidden" name="form-name" value="contactForm" />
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
    encode(data) {
      return Object.keys(data).map(key => encodeURIComponent((key) + '=' + encodeURIComponent(data[key])))
      .join('&')
    },
    handleSubmit () {
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded'},
        body: this.encode({
          'form-name' : 'contactForm',
          ...this.formData
        })
      })
      .then(() => {
        this.formData = "";
        this.$router.push('contact-ok')
      })
      .catch(error => alert(error))
          console.log(this.emailAdress + this.emailMessage);
    }
  }
}
</script>