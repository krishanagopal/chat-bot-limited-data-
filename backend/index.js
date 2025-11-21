import express from 'express'
import dotenv from 'dotenv'
import mongoose from "mongoose"
import cors from 'cors'

import messageRoute from './routes/message.route.js';


const app = express()
dotenv.config()

app.use(cors());


const port = process.env.PORT || 3001

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("Connected to MongoDB")
}).catch((errr)=>{
  console.log("Error connecting to MongoDB", errr)
})


app.use(express.json());
app.use("/bot/v1/",messageRoute);


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
