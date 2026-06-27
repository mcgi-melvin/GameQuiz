const {query} = require('../db')

class UserSession {
    constructor( data = {} ) {
        for (let key of Object.entries(data)) {
            this[key[0]] = key[1]
        }
    }

    async create() {
        const sql = "INSERT INTO user_sessions (user) VALUES (?)";

        return await query(sql, [
            this.user
        ])
    }

    async get( field = "user" ) {
        try {
            const sql = `SELECT * FROM user_sessions WHERE ${field}=? ORDER BY date_created DESC LIMIT 1`

            const {rows} = await query(sql, [
                this[field]
            ])

            if( !rows.length ) return false

            return rows[0]
        } catch (e) {
            return false
        }
    }

    static parseToken( header_token ) {
        if( !header_token ) return false
        const token = header_token.split(' ')
        if( token[1] )
            return token[1]
        return false
    }
}

module.exports = UserSession