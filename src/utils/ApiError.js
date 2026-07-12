class ApiError extends Error {
    constructor(status, message) {
        super(message);

        this.status = status;
        this.success = false;

        Error.captureStackTrace(this, this.constructor);
    }
}
module.exports = ApiError;