<template>
  <section class="hero" data-speed="5" data-type="background">
    <article class="row">
      <div class="hero-photo columns">
        <span class="img_left" id="avatar"></span>
        <a href="./CV_JSPERU_2024.pdf" class="large button" id="btn_CV"
          >CV complet (2024)</a
        >
      </div>
      <div class="hero-resume columns">
        <h2>En bref :</h2>
        <ul class="bref">
          <li v-for="item in exp">
            <span class="title">{{ item.title }} : </span>
            <span :class="{ 'tag': item.tag }">{{ item.value }}</span>
          </li>
        </ul>
        <img :src="opquast" width="150" alt="Opquast Badge" />
      </div>
    </article>
  </section>
</template>

<script setup>
import opquast from "../assets/img/badge_avance.svg";
const exp = [
  { title: "Situation", value: "En mission chez Decathlon", tag: true },
  { title: "Poste", value: "Dev Front-End / Scrum master" },
  { title: "Statut", value: "Freelance" },
  { title: "Clients", value: "Decathlon, Auchan, AXA,..." },
  { title: "Localisation", value: "Lille" },
  { title: "Expertise", value: "HTML5 / CSS3 / Javascript, Vue.js" },
  { title: "Frameworks", value: "VUE.js , Svelte, Astro, React..." },
  { title: "Skills", value: "Best Practices, Optimisation, Performances" },
  { title: "Formation", value: "Gestion de projet SI / OpenClassrooms " },
  { title: "Certification", value: "Opquast 2020" },
];
</script>

<style lang="scss">
@import "./src/assets/sass/components/hero";

.bref {
  .title {
    font-weight: 900;
  }
}

.tag {
  padding: 0.2rem 0.4rem;
  position: relative;

  &:before {
    content: "";
    background: $secondary;
    position: absolute;
    left: -.2rem;
    bottom: 0;
    height: 1rem;
    width: 100%;
    z-index: -1;
    opacity: .8;
    transform: rotate(-3deg);
  }
}
</style>
