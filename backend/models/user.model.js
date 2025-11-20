import { text } from 'express';
import mongoose from 'mongoose';

const userSchema =new mongoose.Schema(
    {
        sender:{
            type :String,
            required :true,

        },
        text:{
            type :String,
            required :true,
        },
        timestamps:{
            type:Date,
            default:Date.now,
        }
    }
)

const userModel=mongoose.model('userModel',userSchema);

export default userModel;