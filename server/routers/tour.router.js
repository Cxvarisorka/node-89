const express = require('express');
const { protect, allowedTo } = require('../middlewares/protect.middleware');
const { getAllTours, getTour, createTour, updateTour, deleteTour } = require('../controllers/tours.controller');

const toursRouter = express.Router();

// Public routes

// GET / -> returns all tours
toursRouter.get('/', getAllTours);

// GET /:id -> returns specific tour
toursRouter.get('/:id', getTour);

// Private

// POST / -> Creates new tour
toursRouter.post('/', protect, allowedTo('admin'), createTour);

// PATCH /:id -> Updates tour by ID
toursRouter.patch('/:id', protect, allowedTo('admin'), updateTour);

// DELETE /:id -> Deletes tour by ID
toursRouter.delete('/:id', protect, allowedTo('admin'), deleteTour);

module.exports = toursRouter;
