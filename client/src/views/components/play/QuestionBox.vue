<script setup lang="ts">
import {computed} from "vue";
import QuestionBoxAnswerButton from "@/views/components/play/QuestionBoxAnswerButton.vue";

const props = defineProps(['data'])

const answers = computed(() => {
    return (JSON.parse(props.data.incorrect_answers).concat(props.data.correct_answer)).sort(() => Math.random() - 0.5)
})
</script>

<template>
    <div class="flex flex-col gap-[50px]">
        <div class="bg-white shadow-2xl rounded-[20px] p-[20px] text-center md:text-[25px] text-[20px]" v-html="data.question"></div>
        <div class="grid grid-cols-2 gap-[10px]">
            <template v-for="answer in answers">
                <QuestionBoxAnswerButton :answer="answer" :correct_answer="data.correct_answer" />
            </template>
        </div>
    </div>

</template>

<style scoped>

</style>
