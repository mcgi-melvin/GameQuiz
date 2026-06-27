<script setup lang="ts">

import Button from "@/views/components/global/Button.vue";
import router from "@/router";
</script>

<template>
    <div class="flex flex-col gap-[30px]">
        <h2 class="text-center text-white text-[50px]">Welcome to Quiz Game</h2>
        <div class="flex flex-col gap-[10px]">
            <Button class="justify-center" @click="router.push({ name: 'play-normal' })">
                Play Normal
            </Button>
            <Button class="justify-center" @click="router.push({ name: 'play-rank' })">
                Play Rank
            </Button>
        </div>
    </div>
</template>

<style scoped>

</style>
