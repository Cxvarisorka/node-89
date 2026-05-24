const fs = require('fs');

const getData = (FILE_URL) => {
    return JSON.parse(fs.readFileSync(FILE_URL));
};

const storeData = (FILE_URL, DATA) => {
    fs.writeFileSync(FILE_URL, JSON.stringify(DATA));
};

module.exports = { getData, storeData };