const Tour = require("../models/tour.model");
const catchAsync = require("../utils/catchAsync.util");
const AppError = require("../utils/appError.util");
const uploadToCloudinary = require("../utils/uploadToCloudinary.util");

// GET /tours - return every tour in the collection
const getAllTours = catchAsync(async (req, res) => {
    const tours = await Tour.find();

    res.status(200).json({
        status: "success",
        message: "Tours successfully returned!",
        results: tours.length,
        data: {
            tours
        }
    });
});

// GET /tours/:id - return a single tour by its id
const getTour = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const tour = await Tour.findById(id);

    // findById resolves to null when no document matches the id.
    // Without this guard we would send a "success" response with tour: null.
    if (!tour) {
        return next(new AppError("No tour found with that id", 404));
    }

    res.status(200).json({
        status: "success",
        message: "Tour successfully returned!",
        data: {
            tour
        }
    });
});

// POST /tours - create a new tour from the request body
const createTour = catchAsync(async (req, res) => {
    const coverImage = await uploadToCloudinary(req.files.coverImage[0].buffer, "coverImages");

    const gallery = await Promise.all(
        req.files.gallery.map(image => uploadToCloudinary(image.buffer, "gallery"))
    );
    
    const tour = await Tour.create({ ...req.body, coverImage, gallery });

    res.status(201).json({
        status: "success",
        message: "Tour successfully created!",
        data: {
            tour
        }
    });
});

// PATCH /tours/:id - update an existing tour and return the updated document
const updateTour = catchAsync(async (req, res, next) => {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
        new: true,          // return the modified document rather than the original
        runValidators: true // re-run schema validators on update
    });

    // findByIdAndUpdate returns null when the id doesn't exist.
    if (!tour) {
        return next(new AppError("No tour found with that id", 404));
    }

    res.status(200).json({
        status: "success",
        message: "Tour successfully updated!",
        data: {
            tour
        }
    });
});

// DELETE /tours/:id - remove a tour by its id
const deleteTour = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const tour = await Tour.findByIdAndDelete(id);

    // Report a 404 instead of pretending we deleted something that never existed.
    if (!tour) {
        return next(new AppError("No tour found with that id", 404));
    }

    res.status(200).json({
        status: "success",
        message: "Tour successfully deleted!"
    });
});

module.exports = { getAllTours, getTour, createTour, updateTour, deleteTour };
