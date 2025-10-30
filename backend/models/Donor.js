import mongoose from "mongoose";

const donorSchema= new mongoose.Schema({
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
        // minLength:6,
    },
    phone:{
        type:Number,
        required:true,  
        minLength:3,
    },

})
const Donor= mongoose.model("Donor", donorSchema);
export default Donor;

