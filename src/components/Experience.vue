<template>
  <section class="content exp">
    <article class="row">
      <h2>Expériences</h2>

      <div class="exp-icon columns">
        <i class="icon_briefcase superbig"></i>
      </div>

      <div class="exp-list columns">
        <ul class="square">
          <li>
            <span class="date">Aout 2021 - {{ today }}</span
            ><br />
            Consultant Front-End<br />
            Freelance Client : Decathlon
          </li>

          <li>
            <span class="date">Sept 2020 - juillet 21</span><br />
            Chef de projet SI<br />
            En formation OpenClassrooms
          </li>

          <li>
            <span class="date">Mai 2020 - Aout 2020</span><br />
            Puericulture, pizzas et certification Opquast <br />
            Famille Peru :)
          </li>

          <li>
            <span class="date">Oct 2018 - Avril 2020</span><br />
            Développeur Front-End<br />
            Freelance<br />
            Client: Verspieren<br />
            Lille<br />
          </li>

          <li>
            <span class="date">Nov 2017 - sept 2018</span><br />
            Développeur Front-End<br />
            Freelance<br />
            Client: Auchan<br />
            Lille<br />
          </li>

          <li>
            <span class="date">Mai 2017 - Nov 2017</span><br />
            Développeur Front-End<br />
            Freelance<br />
            Clients: AXA (pour Altima°) / Leroy Merlin<br />
            Lille<br />
          </li>

          <li>
            <span class="date">Août 2016 - Mai 2017</span><br />
            Développeur Front-End<br />
            Freelance<br />
            Client: Auchan<br />
            Lille<br />
          </li>

          <li>
            <span class="date">Mars 2016 - Août 2016</span><br />
            Lead Developpeur Front-End<br />
            Employeur :
            <a href="https://www.sqli-digital-experience.com/">SQLI</a><br />
            Roubaix<br />
          </li>

          <li>
            <span class="date">2011 - Mars 2016</span><br />
            Développeur Front-End<br />
            Employeur : Altima°<br />
            Clients : Auchan, AXA...<br />
            <a href="https://www.accentureinteractive.fr/">Altima°</a><br />
            Paris + Lille<br />
          </li>

          <li>
            <span class="date">2010-2011</span><br />
            Intégrateur, Web Designer<br />
            Employeur : Axecibles<br />
            Lille<br />
          </li>

          <li>
            <span class="date">2008-2010</span><br />
            Intégrateur, Web Designer<br />
            Employeur : CommePromis (agence de communication)<br />
            Cambrai<br />
            <span class="points">...</span><br /><br />
            <a class="button" href="../cv_jsperu_2021.pdf"
              >La suite sur le CV</a
            >
          </li>
        </ul>
      </div>
    </article>
  </section>
</template>

<script setup>
import { format } from "date-fns";
const today = format(new Date(), "dd-MM-yyyy");

const experience = [
  {
    time: "",
    titre: "",
    status: "",
    client: "",

  }
]
</script>

<style lang="scss">
@import "./src/assets/sass/components/experience";
</style>
