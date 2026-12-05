import { model , Schema } from "mongoose";

const lessonSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:[Schema.Types.Mixed],
        required:true
    },
    isEnriched:{
        type:Boolean,
        default:false
    },
    module:{
        type:Schema.Types.ObjectId,
        ref:'Module',
        required:true
    }
})

export const lessonModel = model('Lesson',lessonSchema);