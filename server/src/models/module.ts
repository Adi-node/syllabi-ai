import mongoose, { model, Model, Schema } from "mongoose";

const moduleSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    course:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course',
        required:true
    },
    lessons:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Lesson'
    }]
},{timestamps:true})

export const moduleModel = model('Module',moduleSchema);