import { createRouter, createWebHistory } from 'vue-router'
import auth from './auth'
import play from "./play.ts";
import {isAuthenticated} from "@/services/authService.ts";
import lobby from "@/router/lobby.ts";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            name: "main",
            meta: { requiresAuth: true },
            redirect: { name: 'lobby-home' },
            children: [
                auth,
                lobby,
                play
            ]
        },
    ],
})

router.beforeEach(async (to, from, next) => {
    if (to.meta.requiresAuth) {
        const isLoggedIn = await isAuthenticated()
        if ( isLoggedIn ) {
            next()
        } else {
            next({ name: 'auth-login' })
        }
    } else {
        next()
    }
})

export default router
