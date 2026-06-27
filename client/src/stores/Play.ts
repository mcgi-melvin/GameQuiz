import {defineStore} from "pinia";
import {type Ref, ref} from "vue";
import fetchQuestion from "@/services/PlayService.ts";

type Trivia = {
    ID: number,
    category: String,
    correct_answer: String,
    incorrect_answer: String,
}

type PlayResponse = {
    status: Boolean,
    message: String
}

type PlayScore = {
    correct: number,
    incorrect: number,
}

const Play = defineStore( 'play', () => {
    const
        trivia : Ref<Trivia | undefined> = ref(),
        playResponse : Ref<PlayResponse | undefined> = ref(),
        scores: Ref<PlayScore> = ref({
            correct: 0,
            incorrect: 0,
        })

    async function getQuestions() {
        const { result } = await fetchQuestion()
        trivia.value = result
    }

    function addCorrectScore() {
        scores.value.correct += 1
    }

    function addIncorrectScore() {
        scores.value.incorrect += 1
    }

    return {
        scores,
        trivia,
        getQuestions,
        addCorrectScore,
        addIncorrectScore,
    }
} )

export default Play
