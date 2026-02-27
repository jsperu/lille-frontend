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
    jobTitle: resume.basics?.label || 'Développeur Front-End Senior',
    url: 'https://lille-frontend.dev/about/jsperu',
    email: resume.basics?.email,
    sameAs: [
      'https://www.linkedin.com/in/jsperu/',
      'https://github.com/jsMusic',
      'https://gitlab.com/jsperu',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'lille-frontend.dev',
      url: 'https://lille-frontend.dev',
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

      <!-- Two-column layout -->
      <div class="cv-layout grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 print:grid-cols-[180px_1fr] print:gap-6">
        <!-- Sidebar -->
        <aside class="cv-sidebar order-2 lg:order-1 print:order-1">
          <CvSkills v-if="resume.skills?.length" :skills="resume.skills" />
          <CvLanguages v-if="resume.languages?.length" :languages="resume.languages" />
          <CvEducation v-if="resume.education?.length" :education="resume.education" />
          <CvCertificates v-if="resume.certificates?.length" :certificates="resume.certificates" />
          <CvInterests v-if="resume.interests?.length" :interests="resume.interests" />
        </aside>

        <!-- Main content -->
        <main class="cv-main order-1 lg:order-2 print:order-2">
          <CvExperience v-if="resume.work?.length" :work="resume.work" />
        </main>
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
