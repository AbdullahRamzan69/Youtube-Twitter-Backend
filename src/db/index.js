import mongoose from "mongoose"
import { DB_NAME } from "../constants.js"


// mongoose returns an object
const connectDB = async ()=>{
    try {
       const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
       console.log(`\n mongoDB connected !! DB host: ${connectionInstance.connection.host}`);
       
    } catch (error) {
        console.log('error in db connection index.js' , error);
        process.exit(1)
    }
}

export default connectDB