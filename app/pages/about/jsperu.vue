<script setup lang="ts">
import resumeData from '../../../content/resume/jsperu.json'

const { t } = useI18n()
const resume = resumeData

// SEO
useSeoMeta({
  title: () => t('seo.cv.title'),
  description: () => t('seo.cv.description'),
  ogTitle: () => t('seo.cv.title'),
  ogDescription: () => t('seo.cv.description'),
  ogImage: 'https://lille-frontend.dev/og-image.png',
  twitterTitle: () => t('seo.cv.title'),
  twitterDescription: () => t('seo.cv.description'),
})

// Canonical vers 3points.app pour éviter le contenu dupliqué
useHead({
  link: [
    { rel: 'canonical', href: 'https://3points.app/about/jsperu', tagPriority: 'high' },
  ],
})

// Schema.org structured data for Person/CV
useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: '/' },
      { name: t('nav.about'), item: '/about' },
      { name: resume.basics?.name || 'Jean-Sébastien Peru', item: '/about/jsperu' },
    ],
  }),
  definePerson({
    name: resume.basics?.name || 'Jean-Sébastien Peru',
    jobTitle: resume.basics?.label || 'Ingénieur logiciel / Software Engineer',
    url: 'https://lille-frontend.dev/about/jsperu',
    email: resume.basics?.email,
    sameAs: [
      'https://3points.app/about/jsperu',
    ],
    worksFor: {
      '@type': 'Organization',
      name: '3points',
      url: 'https://3points.app',
    },
  }),
])

const handlePrint = () => {
  window.print()
}
</script>

<template>
  <div class="cv-page bg-dots-subtle print:bg-none print:pt-0">
    <div class="container section print:py-0 print:px-0">
      <!-- Header -->
      <CvHeader v-if="resume.basics" :basics="resume.basics" />

      <!-- Single column layout for ATS-optimized CV -->
      <div class="cv-layout grid grid-cols-1 gap-8 print:grid-cols-1 print:gap-6">
        <!-- Header -->
        
        <!-- Compétences first -->
        <section class="cv-section">
          <CvSkills v-if="resume.skills?.length" :skills="resume.skills" />
        </section>

        <!-- Expériences après compétences -->
        <main class="cv-main print:order-1">
          <CvExperience v-if="resume.work?.length" :work="resume.work" />
        </main>

        <!-- Formation -->
        <section class="cv-section">
          <CvEducation v-if="resume.education?.length" :education="resume.education" />
        </section>

        <!-- Certifications -->
        <section class="cv-section">
          <CvCertificates v-if="resume.certificates?.length" :certificates="resume.certificates" />
        </section>

        <!-- Langues -->
        <section class="cv-section">
          <CvLanguages v-if="resume.languages?.length" :languages="resume.languages" />
        </section>

        <!-- Intérêts -->
        <section class="cv-section">
          <CvInterests v-if="resume.interests?.length" :interests="resume.interests" />
        </section>
      </div>

      <!-- Print button -->
      <div class="fixed bottom-8 right-8 print:hidden">
        <button
          class="btn btn-primary btn-lg shadow-lg"
          @click="handlePrint"
        >
          <UIcon name="i-lucide-printer" class="w-5 h-5" />
          Imprimer / PDF
        </button>
      </div>
    </div>
  </div>
</template>
