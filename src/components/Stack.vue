<template>
  <section class="content stack">
    <article class="flex-column flex-center">
      <h2>Stack technique</h2>
      <h3>Ce avec quoi j'aime travailler</h3>
      <div class="icons">
        <img :src="vue" alt="vue.js" />
        <img :src="vite" alt="vite" />
        <img :src="webstorm" alt="webstorm" />
        <img :src="js" alt="js" />
        <img :src="svelte" alt="svelte" />
        <img :src="sass" alt="sass" />
        <img :src="gitlab" alt="gitlab" />
        <img :src="vercel" alt="vercel" />
        <img :src="html" alt="html" />
        <img :src="linux" alt="linux" />
      </div>
    </article>
    <article class="flex-column flex-center">
      <h3>Ce avec quoi j'ai travaillé</h3>
      <div class="icons">
        <img :src="github" alt="github" />
        <img :src="react" alt="react" />
        <img :src="figma" alt="figma" />
        <img :src="spring" alt="spring" />
        <img :src="cypress" alt="cypress" />
        <img :src="ts" alt="ts" />
        <img :src="symfony" alt="symfony" />
      </div>
    </article>
  </section>
</template>

<script setup>
import vue from "../assets/img/vue.svg";
import svelte from "../assets/img/svelte-icon.svg";
import js from "../assets/img/javascript.svg";
import vite from "../assets/img/vitejs.svg";
import webstorm from "../assets/img/webstorm.svg";
import gitlab from "../assets/img/gitlab.svg";
import github from "../assets/img/github.svg";
import sass from "../assets/img/sass.svg";
import cypress from "../assets/img/cypress.svg";
import ts from "../assets/img/typescript-icon.svg";
import symfony from "../assets/img/symfony.svg";
import spring from "../assets/img/spring-icon.svg";
import figma from "../assets/img/figma.svg";
import react from "../assets/img/react.svg";
import html from "../assets/img/html.svg";
import vercel from "../assets/img/vercel.svg";
import linux from "../assets/img/linux-tux.svg";
</script>

<style lang="scss">
.stack {
  display: block;
}

.icons {
  display: flex;

  img {
    margin: 2rem;
    height: 2rem;
    &:hover{
      transform: scale(1.2 , 1.2);
    }
  }
}
</style>
