<template>
  <header role="banner">
    <article class="row">
      <router-link to="/">
        <h1 class="header-title columns" id="title">JS <b>PERU</b><br>
          <span>Dév Front-End / Lille / Freelance</span>
        </h1>
      </router-link>
      <nav class="header-social columns" id="social">
        <ul>
          <li><a href="https://twitter.com/steedMikebrant" title="Twitter" ><i class="icon_twitter"></i></a></li>
          <li><a href="https://www.linkedin.com/in/jsperu/" title="Linkedin"><i class="icon_linkedin"></i></a></li>
          <li><a href="mailto:contact@jsperu.fr" title="Email"><i class="icon_email"></i></a></li>
<!--          <li><router-link to="/contact" title="contact@jsperu.fr"><i class="icon_email"></i></router-link></li>-->
        </ul>
      </nav>
    </article>
  </header>
</template>

<style lang="scss">
@import "./src/assets/sass/components/header";
</style>