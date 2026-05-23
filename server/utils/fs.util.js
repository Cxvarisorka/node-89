const fs = require('fs');

const writeFile = (FILE_URL, arr) => {
    fs.writeFileSync(FILE_URL, JSON.stringify(arr));
};

const readFile = (FILE_URL) => {
    const data = JSON.parse(fs.readFileSync(FILE_URL));
    return data;
};

module.exports = { writeFile, readFile };