import mongoose from "mongoose";

const VolunteerSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        minLength:5,
    },
    password:{
        type:String,
        required:true,
        minLength:6,
    },
    phone:{
        type:Integer,
        required:true,  
        minLength:10,
    },

})
const Volunteer= mongoose.model("Volunteer", VolunteerSchema);
export default Volunteer;

