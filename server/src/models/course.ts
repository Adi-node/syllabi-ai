import mongoose, { model, Model, Schema } from "mongoose";

const courseSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    creator:{
        type:String,
        required:true
    },
    modules:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Module'
    }],
    tags:[{
        type:String,
        trim:true
    }]
},{timestamps:true})

export const courseModel = model('Course',courseSchema) ;