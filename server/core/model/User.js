const
    {query} = require('../db'),
    bcrypt = require('bcryptjs')

class User {

    constructor() {

    }

    async create( data = {} ) {
        try {
            const sql = "INSERT into users (username, password, email, first_name, last_name, type) VALUES (?,?,?,?,?, ?)"

            return await query(sql, [
                data.username,
                await this.encrypt_password(data.password),
                data.email,
                data.first_name,
                data.last_name,
                data.type ?? "guest"
            ])
        } catch (e) {
            return e
        }
    }

    async login( username ) {
        try {
            const sql = "SELECT * FROM users WHERE `username`=? LIMIT 1"

            let {rows} = await query(sql, [username])

            return rows[0]
        } catch (e) {
            return e
        }
    }

    async get( data = {} ) {
        try {
            const sql = `SELECT * FROM users WHERE ${Object.keys(data).map(item => `${item}=?`).join(" AND ")} LIMIT 1`

            let {rows} = await query(sql, Object.values(data))

            if( !rows.length ) return false

            return rows[0]
        } catch (e) {
            return e
        }
    }

    static async usernameExists( username ) {
        try {
            const sql = "SELECT * FROM users WHERE username = ? LIMIT 1";

            const result = await query( sql, [ username ] )

            return result.rows.length
        } catch (e) {
            return false
        }
    }

    static async emailExists( email ) {
        try {
            const sql = "SELECT * FROM users WHERE email = ? LIMIT 1";

            const result = await query( sql, [ email ] )

            return result.rows.length
        } catch (e) {
            return false
        }
    }

    static comparePassword( password, password_confirm ) {
        return password === password_confirm
    }

    async encrypt_password( password ) {
        const salt = await bcrypt.genSalt(10)
        return await bcrypt.hash(password, salt)
    }

    static async verify_password( password, password_hash ) {
        return await bcrypt.compare(password, password_hash)
    }
}

module.exports = User