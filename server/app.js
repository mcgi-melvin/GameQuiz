require('dotenv').config()

const
    cors = require('cors'),
    express = require('express'),
    { createServer } = require('http'),
    app = express(),
    { Server } = require('socket.io'),
    server = createServer(app),
    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173"
        }
    }),
    bodyParser = require('body-parser'),
    port = parseInt( process.env.APP_PORT ) || 3000,
    Trivia = require("./core/model/Trivia"),
    User = require("./core/model/User"),
    UserSession = require("./core/model/UserSession"),
    Quiz = require("./core/model/Quiz"),
    {verifyRegistration, verifyLogin, verifyToken} = require("./core/middleware/AuthMiddleware");

const corsOptions = {
    credentials: true,
    origin: ['http://localhost:5173'] // Whitelist the domains you want to allow
};

app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors(corsOptions))

app.get('/', function (req, res) {
    res.send("Working")
})

app.get('/fetch', (req, res) => {
    (async () => {
        try {
            const
                fres = await fetch('https://opentdb.com/api.php?amount=50'),
                data = await fres.json(),
                out = []

            if( !data.results ) res.send( 'No Results Found' )

            for ( const [key, item] of Object.entries(data.results) ) {
                const trivia = new Trivia( item.question, item.correct_answer, item.incorrect_answers, item.difficulty, item.type, item.category )
                const exists = await trivia.get({
                    question: item.question,
                    category: item.category,
                })

                if( exists && !exists.length ) {
                    const out_res = await trivia.save()
                    if( out_res ) out.push( out_res )
                }

            }
            res.send( out )
        } catch (e) {
            res.send( e.message )
        }
    })()
})

app.post('/auth/register', verifyRegistration, async (req, res) => {
    const user = new User()

    const result = await user.create( req.body )

    return res.status(200).json({ message: "Registered successfully", result: result })
})

app.post('/auth/login', verifyLogin, async (req, res) => {
    const user = new User()
    let u = null

    let result = await user.login(req.body.username)

    if( result.ID ) {
        const user_session = new UserSession({user: result.ID})

        const save = await user_session.create()

        if( save ) {
            const session = await user_session.get()
            u = await user.get({ ID: session.user })
            if( u ) u.session = session
        }
    }

    return res.json(u)
})

app.post("/auth/login/guest", async (req, res) => {
    const user = new User()

    //TODO create account

    //TODO create session

    //TODO return user

    return res.status(200).json({ message: "Logging In" })
})

app.get('/auth/me', verifyToken, async (req, res) => {
    const
        userClass = new User(),
        token = UserSession.parseToken( req.headers.authorization ),
        user_session = new UserSession({token: token}),
        session = await user_session.get('token'),
        user = await userClass.get({ID: session.user})

    if( user )
        user.session = session

    res.send(user)
})

app.get('/play/question', async (req, res) => {
    const
        trivia = new Trivia(),
        result = await trivia.get()

    return res.status(200).json({ message: "Question Fetched", result: result[0] })
})

app.post('/play/answer/send', async (req, res) => {
    const
        quiz = new Quiz()
})

io.on('connection', (socket) => {
    console.log('a user connected');
    socket.on('disconnect', () => {
        console.log('user disconnected');
    });
})

server.listen( port, () => {
    console.log(`Quiz app listening on port ${port}`);
})