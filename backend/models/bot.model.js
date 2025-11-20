import { text } from 'express';
import mongoose from 'mongoose';

const botSchema =new mongoose.Schema(
    {
       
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

const botModel=mongoose.model('botModel',botSchema);

export default botModel;