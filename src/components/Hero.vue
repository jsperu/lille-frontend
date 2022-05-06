<template>
  <section class="hero" data-speed="5" data-type="background">
    <article class="row">
      <div class="hero-photo columns">
        <span class="img_left" id="avatar"></span>
        <a href="./cv_jsperu.pdf" class="large button" id="btn_CV"
          >CV complet (2022)</a>
        >
      </div>
      <div class="hero-resume columns">
        <h2>En bref :</h2>
        <ul class="bref">
          <li>
            <span>Situation : </span>
            <span class="tag">En mission chez Decathlon</span>
          </li>
          <li v-for="(value, key) in exp">
            <span>{{ key }} : </span>
            {{ value }}
          </li>
        </ul>
        <img :src="opquast" width="150" alt="Opquast Badge"/>
      </div>
    </article>
  </section>
</template>

<script setup>
import opquast from "../assets/img/badge_avance.svg";
const exp = {
  "Poste": "Dev Front-End / Scrum master",
  "Statut": "Freelance",
  "Clients": "Decathlon, Auchan, AXA,...",
  "Localisation": "Lille",
  "Expertise": "HTML5 / CSS3 / Javascript, Vue.js",
  "Frameworks": "VUE.js , Svelte, Astro, React...",
  "Skills": "Best Practices, Optimisation, Performances",
  "Formation": "Gestion de projet SI / OpenClassrooms ",
  "Certification" : "Opquast 2020",
};
</script>

<style lang="scss">
@import "./src/assets/sass/components/hero";

.bref {
  span {
    font-weight: 900;
  }
}

.tag {
  background: $orange;
  padding: .2rem .4rem;
  border-radius: .3rem;
}
</style>
