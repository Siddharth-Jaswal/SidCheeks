function asyncWrapper(fn){
    return(
        async (req,res,next)=>{
            try{
                await fn(req,res,next)
            }catch(err){
                console.log("Error occured inside async wrapper:",err)
                next(err)
            }
        }
    )
}

export default asyncWrapper