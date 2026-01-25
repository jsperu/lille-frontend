/**
 * Middleware pour protéger les pages du lab en production
 * Les pages /lab/* ne sont accessibles qu'en mode développement
 */
export default defineNuxtRouteMiddleware((to) => {
  // Vérifier si la route commence par /lab
  if (to.path.startsWith('/lab')) {
    // En production, rediriger vers la page d'accueil
    if (!import.meta.dev) {
      return navigateTo('/')
    }
  }
})