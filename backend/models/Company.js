import mongoose from "mongoose";

const companySchema= new mongoose.Schema({
    name:{
        type:String,    
        required:true,
    },
    address:{
        type:String,
        required:true,
    },
    eventName:{
        type:String,
        required:true,
        unique:true
    },
    eventDate:{
        type:Date,
        required:true,
    },
    eventLocation:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
})

const Company= mongoose.model("Company", companySchema);
export default Company;