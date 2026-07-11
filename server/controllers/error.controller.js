const sendDevError = (err, res) => {
    res.status(err.statusCode || 500).json({
        success: false,
        status: err.status || 'error',
        message: err.message,
        error: err,
        stack: err.stack
    });
};

const sendProdError = (err, res) => {
    // Trusted, expected errors -> send detail to the client.
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            success: false,
            status: err.status,
            message: err.message
        });
    }

    // Unknown/programming errors -> don't leak internals.
    console.error("UNEXPECTED ERROR 💥", err);
    res.status(500).json({
        success: false,
        status: "error",
        message: "Something went wrong!"
    });
};

const globalErrorHandler = (err, req, res, next) => {
    if(process.env.NODE_ENV === 'dev'){
        sendDevError(err, res);
    } else {
        sendProdError(err, res);
    }
};

module.exports = globalErrorHandler;

// development
// production