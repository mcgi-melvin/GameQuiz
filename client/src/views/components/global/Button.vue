<script setup lang="ts">
const props = defineProps({
    type: {
        type: String,
        default: 'button'
    },
    className: String,
    disabled: Boolean,
})

defineModel('loading')
</script>

<template>
    <button :class="`flex items-center gap-[10px] ${props.className}`">
        <slot></slot>
        <template v-if="loading">
            <img class="w-[15px]" src="@/assets/images/spinning-circles.svg" alt="Loader" />
        </template>
    </button>
</template>

<style scoped>
button {
    background-color: var(--vt-c-indigo);
    color: #fff;
    cursor: pointer;
    border: none;
    outline: none;
    padding: 10px 20px;
}
</style>
