<script setup lang="ts">
import BaseLayout from "@/views/layouts/BaseLayout.vue";
import Play from "@/stores/Play.ts";

const play = Play()
</script>

<template>
    <BaseLayout>
        <template #main-left>
            <div class="">

            </div>
            <div class="flex flex-col gap-[10px]">
                <div class="grid grid-cols-2 gap-[20px]">
                    <div class="flex items-center gap-[10px] bg-white p-2 rounded-[10px]">
                        <div class="">
                            <svg class="w-[20px] fill-green-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>
                        </div>
                        <div class="text-[20px]">{{ play.scores.correct }}</div>
                    </div>
                    <div class="flex items-center gap-[10px] bg-white p-2 rounded-[10px]">
                        <div class="">
                            <svg class="w-[20px] fill-red-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"/></svg>
                        </div>
                        <div class="text-[20px]">{{ play.scores.incorrect }}</div>
                    </div>
                </div>
            </div>
        </template>
        <div class="w-full h-full flex items-center justify-center">
            <router-view />
        </div>
    </BaseLayout>
</template>

<style scoped>

</style>
