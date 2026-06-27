<script setup lang="ts">
import {ref} from "vue";
import Input from "@/views/components/form/Input.vue";
import Button from "@/views/components/global/Button.vue";
import api from "@/services/api.ts";
import router from "@/router";
import {User} from "@/stores/User.ts";

const
    loading = ref(false),
    login_data = {
        username: '',
        password: ''
    },
    form_data = ref({
        username: '',
        password: ''
    })

const submit = async () => {
    loading.value = true
    try {
        const { data } = await api.post(`/auth/login?`, form_data.value)
        if( data )
            localStorage.setItem('user', JSON.stringify(data))

        const user = User()

        user.setData( data )

        data.value = JSON.parse(JSON.stringify(login_data))
        await router.push( { name: 'lobby-home' } )
    } catch (e) {
        console.log(e)
        form_data.value.password = ""
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div class="max-w-[500px] w-full m:p-10 p-7 shadow-2xl bg-white">
        <form
            class="w-full flex flex-col gap-[20px]"
            @submit.prevent="submit"
            autocomplete="off"
        >
            <div class="form-field">
                <Input
                    type="text"
                    label="Username"
                    placeholder="Enter your username"
                    v-model="form_data.username"
                />
            </div>
            <div class="form-field">
                <Input
                    type="password"
                    label="Password"
                    placeholder="Enter your password"
                    v-model="form_data.password"
                />
            </div>
            <div class="form-button">
                <Button type="submit" v-model:loading="loading">Login</Button>
            </div>
        </form>
    </div>
</template>

<style scoped>

</style>
