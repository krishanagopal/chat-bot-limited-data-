import express from 'express'
import dotenv from 'dotenv'
import mongoose from "mongoose"

import messageRoute from './routes/message.route.js';


const app = express()
dotenv.config()




const port = process.env.PORT || 3001

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("Connected to MongoDB")
}).catch((errr)=>{
  console.log("Error connecting to MongoDB", errr)
})


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
