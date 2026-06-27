<script setup lang="ts">
const props = defineProps({
    id: String,
    className: String,
    label: String,
    placeholder: String,
    type: String,
    modelValue: String
})

const emit = defineEmits(["update:modelValue"])
</script>

<template>
    <label :for="props.id" v-if="props.label">{{ props.label }}</label>
    <input
        :id="props.id"
        :class="`${props.className} w-full`"
        :type="props.type"
        :placeholder="props.placeholder"
        :value="props.modelValue"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement)?.value)"
    />
</template>

<style scoped>
label {
    display: block;
    font-weight: 700;
    margin-bottom: 4px;
}
input {
    border-width: 1px;
    border-style: solid;
    border-color: #eaeaea;
    border-radius: 4px;
    outline: none;
    padding: 8px 12px;
    transition: all 0.3s ease-in-out;
}
input:focus {
    border-color: #b6b6b6;
}
</style>
