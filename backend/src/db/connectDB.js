import mongoose from "mongoose"
import {DB_NAME} from "../constants.js"

async function connectDB(){
    try{
        await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
        console.log("DB connected successfully")
    }catch(err){
        console.log("Error in connecting DB:",err)
        process.exit(1)
    }
}

export default connectDB