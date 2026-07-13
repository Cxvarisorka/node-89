const express = require('express');
const { protect, allowedTo } = require('../middlewares/protect.middleware');

const toursRouter = express.Router();

toursRouter.get('/', protect, allowedTo('admin'), (req, res) => {
    console.log(req.user);
});

module.exports = toursRouter;
