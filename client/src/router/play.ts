export default {
    path: "/play",
    name: "play",
    component: () => import("@/views/pages/Play.vue"),
    children: [
        {
            path: "normal",
            name: "play-normal",
            component: () => import("@/views/play/Normal.vue")
        },
        {
            path: "rank",
            name: "play-rank",
            component: () => import("@/views/play/Rank.vue")
        }
    ]
}
