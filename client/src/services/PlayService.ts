import api from "@/services/api.ts";
import request from 'axios'

type TodoSuccessResponse = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

type TodoErrorResponse = {
    error: string;
}

const fetchQuestion = async () => {
    try {
        const { data } = await api.get(`/play/question`)
        if( !data ) return
        return data
    } catch (err) {
        if (request.isAxiosError(err) && err.response) {
            console.log((err.response?.data.message as TodoErrorResponse).error);
        }
    }
}

export default fetchQuestion;
