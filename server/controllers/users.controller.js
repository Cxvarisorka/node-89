// 1) user input
// 2) check if user exsist
// 3) if exsists return error
// 4) if email is new, then succes register

const CORS_HEADERS = {
    'Access-Control-Allow-Origin': 'http://localhost:5173',                 
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, DELETE',
    'Access-Control-Allow-Headers': 'Content-Type',   
    'Access-Control-Max-Age': '2592000' 
}

const { readFile, writeFile } = require("../utils/fs.util");


const FILE_URL = 'database/users.json';

const register = (req, res) => {
    const {email, password, fullname} = req.body;

    const users = readFile(FILE_URL);

    const isExsist = users.some((user) => user.email == email);

    if(isExsist) {
        res.writeHead(400, {
            'Content-Type': 'application/json',
            ...CORS_HEADERS
        });
        return res.end(JSON.stringify({
            status: "failed",
            message: "Email already registered!"
        }));
    };

    const user = {
        email,
        password,
        fullname,
        id: Date.now()
    };

    users.push(user);

    writeFile(FILE_URL, users);

    res.writeHead(201, {
        'Content-Type': 'application/json',
        ...CORS_HEADERS
    });
    res.end(JSON.stringify({
        status: "success",
        message: "Succesfully registered!"
    }));
};

const login = (req, res) => {
    const {email, password} = req.body;
    const users = readFile(FILE_URL);

    const user = users.find((u) => u.email == email);

    if(!user) {
        res.writeHead(400, {
            'Content-Type': 'application/json',
            ...CORS_HEADERS
        });
        return res.end(JSON.stringify({
            status: "failed",
            message: "Credentials is incorrect!"
        }));
    }

    if(user.password != password) {
        res.writeHead(400, {
            'Content-Type': 'application/json',
            ...CORS_HEADERS
        });
        return res.end(JSON.stringify({
            status: "failed",
            message: "Credentials is incorrect!"
        }));
    }

    res.writeHead(200, {
        'Content-Type': 'application/json',
        ...CORS_HEADERS
    });
    return res.end(JSON.stringify({...user, password: undefined}));
};

module.exports = {register, login};