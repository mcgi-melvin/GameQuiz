import api from "@/services/api.ts";

export const isAuthenticated = async () => {
    if( !localStorage.getItem('user') ) return false
    const user = JSON.parse( localStorage.getItem('user') ?? "" )
    if( !user ) return false
    try {
        const {status} = await api.get('/auth/me', {
            headers: {
                'Authorization': `Bearer ${user.session.token}`
            }
        })
        return status === 200
    } catch (e) {
        return false
    }
}
