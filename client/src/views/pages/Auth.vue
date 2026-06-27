<script setup lang="ts">
import BaseLayout from "@/views/layouts/BaseLayout.vue";
</script>

<template>
    <BaseLayout>
        <template #header-right>
            <div></div>
        </template>
        <div class="flex items-center justify-center w-full h-full">
            <router-view />
        </div>
        <template #footer>
            <div></div>
        </template>
    </BaseLayout>
</template>

<style scoped>

</style>
