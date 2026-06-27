<script setup lang="ts">
import Button from "@/views/components/global/Button.vue";
import Play from "@/stores/Play.ts";
import {ref} from "vue";

const
    loading = ref(false),
    play = Play(),
    props = defineProps(['answer', 'correct_answer'])

const sendAnswer = async () => {
    loading.value = true;
    try {
        // Upload the answer data to the database


        if( props.answer !== props.correct_answer ) {
            play.addIncorrectScore()
            return
        }

        play.addCorrectScore()
    } catch (e) {
        console.log( e )
    } finally {
        loading.value = false;
        await play.getQuestions()
    }

}
</script>

<template>
    <Button
        class="justify-center cursor-pointer w-full rounded-[10px] bg-green-600 p-[10px] break-words font-bold shadow"
        @click="sendAnswer()"
    >
        <span v-html="answer"></span>
        <img v-if="loading" class="w-[15px]" src="@/assets/images/spinning-circles.svg" alt="Loader" />
    </Button>
</template>

<style scoped>

</style>
