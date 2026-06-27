import {defineStore} from "pinia";
import {isAuthenticated} from "@/services/authService.ts";

interface UserInterface {
    id: string,
    username: string,
    email: string,
    first_name: string,
    last_name: string,
    type: string,
}

export const User = defineStore('User', () => {
    const
        ID: string = '',
        username: string = '',
        email: string = '',
        first_name: string = '',
        last_name: string = '',
        type: string = ''

    function setData( data: UserInterface ) {
        for (let item of Object.entries(data)) {
            item[0] = item[1]
        }
    }

    return {
        setData
    }
})
