import express from 'express'
import { connectDB } from './db/connectdb.js'


import dotenv from 'dotenv'
dotenv.config()

const app = express()


app.get("/", (req, res) => {
    res.send("Server respondo on blank page on '/'")
})


app.listen(3002, () => {
    connectDB()
    console.log("Server is running on port 3002!")
})


// wvbycIwLbSjxHhFa

// mongodb+srv://mmnemoto8187_db_user:wvbycIwLbSjxHhFa@auth-mern.2fq0ur9.mongodb.net/auth-mern?appName=auth-mern