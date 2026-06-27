<script setup lang="ts">
import QuestionBox from "@/views/components/play/QuestionBox.vue";
import Play from "@/stores/Play.ts";
import {computed} from "vue";


const play = Play()

play.getQuestions()

const triviaData = computed(() => play.trivia)
</script>

<template>
    <div v-if="triviaData" class="w-full flex flex-col gap-[50px] items-center justify-center">
        <QuestionBox :data="triviaData" />
    </div>
</template>

<style scoped>

</style>
