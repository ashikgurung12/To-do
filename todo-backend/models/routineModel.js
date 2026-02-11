import mongoose from "mongoose"
const RoutineSchema = new mongoose.Schema(
    {

        title:{
         type: String,
         required: true,  //validators
         trim: true         //remove white spaces

        },
        description:{
            type: String,
            trim:true,
            default:""
        },
        // author:{
        //     type:mongoose.Schema.Types.ObjectId,
        //     ref:"User",
        //     required:true
        // }

    },
    {
        timestamps:true
    }
)
export default mongoose.model("Routine",RoutineSchema)
                             //"Routine" is , RoutineSchema