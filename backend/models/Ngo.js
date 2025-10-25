import mongoose from "mongoose";

const NGOSchema= new mongoose.Schema({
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

})

const NGO= mongoose.model("NGO", NGOSchema);
export default NGO;