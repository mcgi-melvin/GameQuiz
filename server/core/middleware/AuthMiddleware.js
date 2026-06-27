
const
    {usernameExists, emailExists, comparePassword, verify_password} = require("../model/User"),
    {parseToken} = require("../model/UserSession"),
    {query} = require("../db")
const UserSession = require("../model/UserSession");

const verifyRegistration = async (req, res, next) => {

    if( !req.body?.username ) return res.status(401).json({ message: "Username cannot be empty" })

    if( !req.body?.password ) return res.status(401).json({ message: "Password cannot be empty" })

    const isPasswordMatch = comparePassword( req.body.password, req.body.password_confirm )
    if( !isPasswordMatch ) return res.status(401).json({ message: "Passwords do not match" })

    const isUsernameExists = await usernameExists( req.body.username )
    if( isUsernameExists ) return res.status(401).json({ message: "Username already exist" })

    const isEmailExists = await emailExists( req.body.email )
    if( isEmailExists ) return res.status(401).json({ message: "Email already exist" })

    /**
     * Force role to user
     * So hackers are not able to make it admin
     */
    if( req.body.role !== 'user' ) req.body.role = 'user'

    next()
}

const verifyLogin = async (req, res, next) => {
    if( !req.body ) return res.status(401).json({ message: "No credentials sent" })
    if( !req.body.username ) return res.status(401).json({ message: "Username cannot be empty" })
    if( !req.body.password ) return res.status(401).json({ message: "Password cannot be empty" })

    const sql = `SELECT * FROM users WHERE username=? LIMIT 1`

    let {rows} = await query(sql, [req.body.username])

    if( rows && !rows.length ) return res.status(401).json({ message: "User is not registered" })

    rows = rows[0]

    const isPassVerified = await verify_password(req.body.password, rows.password)
    if( !isPassVerified ) return res.status(401).json({ message: "Incorrect Password" })

    next()
}

const verifyToken = async (req, res, next) => {
    if( !req.headers.authorization ) return res.status(401).json({ message: "No token provided" })

    const token = parseToken( req.headers.authorization )
    if( !token ) return res.status(401).json({ message: "Token not found" })

    const userSession = new UserSession({token: token})

    const session = await userSession.get('token')
    if( !session ) return res.status(401).json({ message: "You must login first" })

    next()
}

module.exports = {
    verifyRegistration,
    verifyLogin,
    verifyToken
}