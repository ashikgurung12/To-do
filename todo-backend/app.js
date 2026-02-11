
import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import routineRoute from "./routes/routine.route.js"
import authRoute from "./routes/auth.route.js"
import cors from "cors"


dotenv.config();
const app = express();

app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))

app.use(express.json())

app.use("/api/routine",routineRoute)
//make new
//api/user
app.use("/api/auth",authRoute)


mongoose.connect(process.env.MONGO_URL)
   .then(()=> {
    app.listen(process.env.PORT, () => console.log('Connected to db & Server running on port', process.env.PORT));
   })
   .catch(err =>
     console.error(err) 
    );







