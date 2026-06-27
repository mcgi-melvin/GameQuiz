import {defineStore} from "pinia";

export type ToastStatus = 'success' | 'error'

const toast = defineStore('toast', () => {

    function showToast() {

    }

    return {
        showToast
    }
})

export default toast;
