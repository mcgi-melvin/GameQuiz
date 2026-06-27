export default {
    path: "auth",
    name: "auth",
    component: () => import("@/views/pages/Auth.vue"),
    meta: { requiresAuth: false },
    children: [
        {
            path: "login",
            name: "auth-login",
            component: () => import("@/views/auth/Login.vue")
        },
        {
            path: "register",
            name: "auth-register",
            component: () => import("@/views/auth/Register.vue")
        },
        {
            path: "password-reset",
            name: "auth-password-reset",
            component: () => import("@/views/auth/PasswordReset.vue")
        }
    ]
}
