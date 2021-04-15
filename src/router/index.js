import { createWebHistory, createRouter } from "vue-router";
import Home from "../pages/Home.vue";
import Contact from "../pages/Contact.vue";
import ContactSuccess from "../pages/ContactSuccess.vue";

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home,
    },
    {
        path: "/contact",
        name: "Contact",
        component: Contact,
    },
    {
        path: "/contact-success",
        name: "ContactSuccess",
        component: ContactSuccess,
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;