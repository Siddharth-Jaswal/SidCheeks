class ApiResponse {
    constructor(statusCode, data=null, message = "Success") {
        this.success = statusCode < 400;
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
    }
}

const sendResponse = (res, statusCode, data, message) => {
    return res.status(statusCode).json(
        new ApiResponse(statusCode, data, message)
    );
};

export {
    ApiResponse,
    sendResponse
};
