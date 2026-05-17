const { register, login } = require("../controllers/users.controller");

const usersRouter = (req, res) => {
    const url = new URL(req.url, 'http://localhost:3000');
    const reqData = `${req.method} ${url.pathname}`;

    switch(reqData) {
        case "POST /register":
            register(req, res);
            break;
        case "POST /login":
            login(req, res);
            break;
        case "GET /test":
            return res.end("working");
    }
};

module.exports = usersRouter;

