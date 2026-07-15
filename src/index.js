import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js";

const PORT = process.env.PORT || 8000 

dotenv.config({
  path: "./.env",
});

connectDB()
.then(()=>{
   app.listen(PORT , ()=>{
    console.log(`DB connected successfully at port: ${process.env.PORT}`); 
   })
    
})
.catch((err)=>{
    console.log("DB CONNECTION FAILED" , err);
})
