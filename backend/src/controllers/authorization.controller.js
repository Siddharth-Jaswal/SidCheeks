import ApiError from "../utils/apiError.js"
import asyncWrapper from "../utils/asyncHandler.js"

function authorize(...roles){
    return asyncWrapper(async (req,res,next)=>{
        const user = req.user
        if(!user){
            throw new ApiError(401,"Please login first")
        }

        if(!roles.includes(user.role)){
            throw new ApiError(403,"Insufficient privileges")
        }
        return next()
    })
}

export default authorize