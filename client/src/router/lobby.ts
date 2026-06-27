export default {
    path: "lobby",
    name: "lobby",
    component: () => import("@/views/pages/Lobby.vue"),
    children: [
        {
            path: "home",
            name: "lobby-home",
            component: () => import("@/views/lobby/Home.vue")
        }
    ]
}
