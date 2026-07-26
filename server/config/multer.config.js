const multer = require('multer');

const storage = multer.memoryStorage();

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, './uploads');
//     },
//     filename: function (req, file, cb) {
//         const uniqueSuffix = Date.now();
//         cb(null, file.fieldname + '-' + uniqueSuffix + '.png');
//     }
// });

const upload = multer({ storage });

module.exports = upload;
