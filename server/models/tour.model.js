const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "title is required"]
    },
    description: {
        type: String,
        required: [true, "Description is required"]
    },
    coverImage: {
        secureUrl: {
            type: String,
            required: true
        },
        publicId: {
            type: String,
            required: true
        },
    },
    gallery: [{
        secureUrl: {
            type: String,
            required: true
        },
        publicId: {
            type: String,
            required: true
        },
    }],
    destination: {
      type: String,
      required: [true, "Destination is required"],
      trim: true,
    },
    price: {
        type: Number,
        required: [true, "Tour price is required"],
        min: [0, "Price cannot be negative"],
    },
    durationDays: {
        type: Number,
        required: [true, "Tour duration is required"],
        min: [1, "Tour must last at least one day"],
    },
    maxGroupSize: {
        type: Number,
        required: [true, "Maximum group size is required"],
        min: [1, "Group size must be at least one"],
    },
    startDates: {
        type: [Date],
        default: [],
    },
    difficulty: {
      type: String,
      enum: {
        values: ["easy", "medium", "hard"],
        message: "Difficulty must be easy, medium, or hard",
      },
      default: "easy",
    },
    ratingAverage: {
        type: Number,
        default: 0,
        min: [0, "Rating cannot be below 0"],
        max: [5, "Rating cannot exceed 5"],
        set: (value) => Math.round(value * 10) / 10,
    },
    ratingQuantity: {
        type: Number,
        default: 0,
        min: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true
});

const Tour = mongoose.model('Tour', tourSchema);

module.exports = Tour;