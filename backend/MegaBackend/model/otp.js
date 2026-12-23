const mongoose=require("mongoose");
const otpSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    otp:{
        type:String,
        require:true,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
        expires:5*60,// 5 minute
    },

} ,{ timestamps: true })

module.exports=mongoose.model("Otp",otpSchema)
