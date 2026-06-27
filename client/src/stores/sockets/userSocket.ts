import { io } from "socket.io-client";
import {defineStore} from "pinia";

const userSocket = defineStore('userSocket', () => {
    const connected : boolean = false
    const socket = io(import.meta.env.VITE_APP_SOCKET_URL)

    return {
        connected,
        socket
    }
});

export default userSocket;

const us = userSocket()

us.socket.on('connect', () => {

})
