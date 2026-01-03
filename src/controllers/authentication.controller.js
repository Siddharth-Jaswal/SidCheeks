import ApiError from "../utils/apiError.js";
import { verifyToken } from "../utils/jwt.js";
import asyncWrapper from "../utils/asyncHandler.js"

async function authenticate(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            throw new ApiError(401, "Authentication required");
        }

        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            throw new ApiError(401, "Token expired");
        }
        if (err.name === "JsonWebTokenError") {
            throw new ApiError(401, "Invalid token");
        }
        throw err;
    }
}


export default asyncWrapper(authenticate)
